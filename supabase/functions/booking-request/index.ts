const defaultAllowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];

function jsonResponse(body: unknown, status: number, headers: HeadersInit) {
  const responseHeaders = new Headers(headers);
  responseHeaders.set("Content-Type", "application/json");
  return new Response(JSON.stringify(body), {
    status,
    headers: responseHeaders,
  });
}

function htmlEscape(value: string) {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character] ?? character);
}

function isDate(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

function isFutureOrToday(value: string) {
  return value >= new Date().toISOString().slice(0, 10);
}

function validateRequest(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const request = input as Record<string, unknown>;
  const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
  const bookingType = text(request.bookingType);
  const propertySlug = text(request.propertySlug);
  const guestName = text(request.guestName);
  const guestEmail = text(request.guestEmail).toLowerCase();
  const guestPhone = text(request.guestPhone);

  if (guestName.length < 2 || guestName.length > 100) return null;
  if (guestEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) return null;
  if (guestPhone.length < 7 || guestPhone.length > 25 || !/^[+()\d\s.-]+$/.test(guestPhone)) return null;

  if (bookingType === "room") {
    const checkIn = text(request.checkIn);
    const checkOut = text(request.checkOut);
    const rooms = Number(request.rooms);
    const guests = Number(request.guests);
    if (!["archie-regency", "golden-leaf"].includes(propertySlug)) return null;
    if (!isDate(checkIn) || !isDate(checkOut) || !isFutureOrToday(checkIn) || checkOut <= checkIn) return null;
    if (!Number.isInteger(rooms) || rooms < 1 || rooms > 4) return null;
    if (!Number.isInteger(guests) || guests < 1 || guests > 4) return null;
    return {
      booking_type: "room",
      property_slug: propertySlug,
      guest_name: guestName,
      guest_email: guestEmail,
      guest_phone: guestPhone,
      check_in: checkIn,
      check_out: checkOut,
      rooms,
      guests,
    };
  }

  if (bookingType === "table") {
    const bookingDate = text(request.bookingDate);
    const bookingTime = text(request.bookingTime);
    const guests = Number(request.guests);
    if (propertySlug !== "the-hungry-bird") return null;
    if (!isDate(bookingDate) || !isFutureOrToday(bookingDate)) return null;
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(bookingTime)) return null;
    if (!Number.isInteger(guests) || guests < 1 || guests > 5) return null;
    return {
      booking_type: "table",
      property_slug: propertySlug,
      guest_name: guestName,
      guest_email: guestEmail,
      guest_phone: guestPhone,
      booking_date: bookingDate,
      booking_time: bookingTime,
      guests,
    };
  }

  return null;
}

Deno.serve(async (request) => {
  const origin = request.headers.get("Origin");
  const configuredOrigins = (Deno.env.get("ALLOWED_ORIGINS") ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const allowedOrigins = configuredOrigins.length ? configuredOrigins : defaultAllowedOrigins;

  if (origin && !allowedOrigins.includes(origin)) {
    return jsonResponse({ error: "Origin is not allowed." }, 403, {});
  }

  const corsHeaders = {
    "Access-Control-Allow-Origin": origin ?? "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };

  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405, corsHeaders);
  }
  if (Number(request.headers.get("Content-Length") ?? 0) > 8192) {
    return jsonResponse({ error: "Request is too large." }, 413, corsHeaders);
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return jsonResponse({ error: "Request body must be valid JSON." }, 400, corsHeaders);
  }

  const booking = validateRequest(input);
  if (!booking) {
    return jsonResponse({ error: "Please check the booking details and try again." }, 400, corsHeaders);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    console.error("Booking request storage is not configured.");
    return jsonResponse({ error: "Booking service is temporarily unavailable." }, 503, corsHeaders);
  }

  const clientIp = request.headers.get("cf-connecting-ip")
    ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim()
    ?? "unknown";
  const ipDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(clientIp));
  const ipHash = Array.from(new Uint8Array(ipDigest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const rateLimitResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/consume_booking_request_limit`, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ p_ip_hash: ipHash, p_max_requests: 5, p_window_seconds: 900 }),
  });
  if (!rateLimitResponse.ok) {
    console.error("Booking request rate limiter failed:", rateLimitResponse.status);
    return jsonResponse({ error: "Booking service is temporarily unavailable." }, 503, corsHeaders);
  }
  if (await rateLimitResponse.json() !== true) {
    return jsonResponse({ error: "Too many requests. Please wait and try again." }, 429, corsHeaders);
  }

  const insertResponse = await fetch(`${supabaseUrl}/rest/v1/booking_requests`, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(booking),
  });
  if (!insertResponse.ok) {
    console.error("Failed to store booking request:", insertResponse.status);
    return jsonResponse({ error: "We couldn't save your request. Please try again." }, 503, corsHeaders);
  }

  const [savedBooking] = await insertResponse.json();
  if (!savedBooking?.id) {
    console.error("Booking request insert returned no record.");
    return jsonResponse({ error: "We couldn't confirm that your request was saved." }, 503, corsHeaders);
  }

  let propertyNotified = false;
  let guestNotified = false;
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const notificationEmail = Deno.env.get("BOOKING_NOTIFICATION_EMAIL");
  const fromEmail = Deno.env.get("BOOKING_FROM_EMAIL");

  if (resendApiKey && notificationEmail && fromEmail) {
    const propertyName = booking.property_slug === "archie-regency"
      ? "Hotel Archie Regency"
      : booking.property_slug === "golden-leaf"
      ? "Hotel Golden Leaf"
      : "The Hungry Bird";
    const bookingDetails = booking.booking_type === "room"
      ? `Check-in: ${booking.check_in}<br>Check-out: ${booking.check_out}<br>Rooms: ${booking.rooms}<br>Guests: ${booking.guests}`
      : `Date: ${booking.booking_date}<br>Time: ${booking.booking_time}<br>Guests: ${booking.guests}`;
    const emailHeaders = {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    };
    const propertyEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: emailHeaders,
      body: JSON.stringify({
        from: fromEmail,
        to: [notificationEmail],
        subject: `New ${booking.booking_type === "room" ? "room" : "table"} request · ${propertyName}`,
        html: `<h2>New booking request</h2><p><strong>Reference:</strong> ${savedBooking.id}</p><p><strong>Property:</strong> ${propertyName}</p><p><strong>Guest:</strong> ${htmlEscape(booking.guest_name)}</p><p><strong>Email:</strong> ${htmlEscape(booking.guest_email)}</p><p><strong>Phone:</strong> ${htmlEscape(booking.guest_phone)}</p><p>${bookingDetails}</p><p>This is a request and is not confirmed until the property contacts the guest.</p>`,
      }),
    });
    propertyNotified = propertyEmailResponse.ok;
    if (!propertyNotified) {
      console.error("Booking saved but property notification delivery failed:", propertyEmailResponse.status);
    }

    const guestEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: emailHeaders,
      body: JSON.stringify({
        from: fromEmail,
        to: [booking.guest_email],
        subject: `We received your request · ${propertyName}`,
        html: `<h2>Your request was received</h2><p>Thank you, ${htmlEscape(booking.guest_name)}. We have sent your request to ${propertyName}.</p><p><strong>Reference:</strong> ${savedBooking.id}</p><p>The property will contact you to confirm availability. This message does not confirm a booking or reservation.</p>`,
      }),
    });
    guestNotified = guestEmailResponse.ok;
    if (!guestNotified) {
      console.error("Booking saved but guest notification delivery failed:", guestEmailResponse.status);
    }
  } else {
    console.error("Booking saved but email notification secrets are not fully configured.");
  }

  return jsonResponse({
    bookingId: savedBooking.id,
    propertyNotified,
    guestNotified,
    notificationSent: propertyNotified && guestNotified,
  }, 201, corsHeaders);
});
