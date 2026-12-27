import React, { useEffect, useMemo, useState } from "react";
import logoUrl from "../THB Logo.png";
import { isSupabaseConfigured, submitBookingRequest, supabase } from "./lib/supabase";

const places = [
  {
    name: "Hotel Archie Regency",
    location: "Ranchi",
    category: "hotel",
    variant: "central",
    slug: "archie-regency",
  },
  {
    name: "Hotel Golden Leaf",
    location: "Ranchi",
    category: "hotel",
    variant: "skyline",
    slug: "golden-leaf",
  },
  {
    name: "The Hungry Bird",
    location: "Ranchi",
    category: "restaurant",
    slug: "the-hungry-bird",
    description: "Seasonal plates, local ingredients, and a table worth lingering at.",
    rating: "4.9",
    reviews: "186",
    variant: "dining",
    label: "GUEST FAVOURITE",
  },
  {
    name: "THB Skyline",
    location: "Bokaro",
    category: "hotel",
    description: "A calm, contemporary stay made for slowing down and settling in.",
    rating: "4.7",
    reviews: "212",
    variant: "skyline",
  },
  {
    name: "The Courtyard",
    location: "Dhanbad",
    category: "restaurant",
    description: "An intimate dining room for good food and even better company.",
    rating: "4.8",
    reviews: "148",
    variant: "courtyard",
  },
];

const heroSlides = [
  {
    eyebrow: "A BETTER KIND OF GETAWAY",
    title: <>Find your own<br />pace in Ranchi.</>,
    description: "Thoughtful stays, local flavours, and a little more room to breathe.",
  },
  {
    eyebrow: "MADE FOR THE MOMENT",
    title: <>Make time<br />for something new.</>,
    description: "Discover places and experiences that feel like they were made for you.",
  },
  {
    eyebrow: "WELCOME TO THB",
    title: <>A warm welcome<br />is always waiting.</>,
    description: "Come for a night. Stay for the feeling of being right where you belong.",
  },
];

const hotelPages = {
  "archie-regency": {
    slug: "archie-regency",
    name: "Hotel Archie Regency",
    location: "Ranchi, Jharkhand",
    variant: "central",
    overview: "A Ranchi hotel with 18 rooms, a restaurant, and a banquet venue.",
    highlights: [
      { icon: "bi-door-open", title: "18 Rooms", detail: "Guest accommodation" },
      { icon: "bi-cup-hot", title: "Restaurant", detail: "On-site dining" },
      { icon: "bi-buildings", title: "Banquet", detail: "Events and gatherings" },
    ],
  },
  "golden-leaf": {
    slug: "golden-leaf",
    name: "Hotel Golden Leaf",
    location: "Ranchi, Jharkhand",
    variant: "skyline",
    overview: "Hotel details and amenities will be added soon.",
    highlights: [],
  },
};

function BrandMark() {
  return (
    <a className="brand-lockup" href="/#home" aria-label="THB Group of Hotels home">
      <img
        className="brand-logo"
        src={logoUrl}
        alt="THB Group of Hotels — The Benchmark of Refined Hospitality"
      />
    </a>
  );
}

function getTodayDate() {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

function PropertyArtwork({ variant }) {
  return (
    <div className={`property-art ${variant}`} aria-hidden="true">
      <span className="art-sun" />
      <span className="art-horizon" />
      <span className="art-building">
        <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
      </span>
      <span className="art-foreground" />
    </div>
  );
}

function HotelDetailsPage({ hotel }) {
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = `${hotel.name} | THB Group of Hotels`;
  }, [hotel.name]);

  const submitRoomRequest = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setBookingError(false);
    setBookingMessage("");
    setSubmitting(true);
    try {
      const result = await submitBookingRequest({
        bookingType: "room",
        propertySlug: hotel.slug,
        guestName: String(formData.get("guestName")),
        guestEmail: String(formData.get("guestEmail")),
        guestPhone: String(formData.get("guestPhone")),
        checkIn: String(formData.get("checkIn")),
        checkOut: String(formData.get("checkOut")),
        rooms: Number(formData.get("rooms")),
        guests: Number(formData.get("guests")),
      });
      setBookingMessage(
        result.notificationSent
          ? `Request ${result.bookingId} was received. The hotel will contact you to confirm availability; this is not a confirmed booking.`
          : result.propertyNotified
          ? `Request ${result.bookingId} was sent to the hotel, but we couldn't email you a receipt. The hotel will contact you to confirm availability; this is not a confirmed booking.`
          : `Request ${result.bookingId} was saved, but the hotel could not be notified. Please contact the hotel to follow up; this is not a confirmed booking.`,
      );
      form.reset();
    } catch (error) {
      setBookingError(true);
      setBookingMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="hotel-details-page">
      <header className="site-header">
        <nav className="navbar page-shell" aria-label="Main navigation">
          <BrandMark />
          <a className="button button-dark" href="/#discover">
            <i className="bi bi-arrow-left" /> All hotels
          </a>
        </nav>
      </header>
      <main className="hotel-detail-main page-shell">
        <div className="hotel-detail-hero">
          <div className="hotel-detail-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> {hotel.location.toUpperCase()}</p>
            <h1>{hotel.name}</h1>
            <p>{hotel.overview}</p>
            <a className="button button-gold" href="#book-rooms">
              Book rooms <i className="bi bi-arrow-down" />
            </a>
          </div>
          <div className="hotel-detail-art">
            <PropertyArtwork variant={hotel.variant} />
          </div>
        </div>
        <section className="hotel-detail-information" aria-labelledby="hotel-information-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> GET TO KNOW THE HOTEL</p>
          <h2 id="hotel-information-heading">Hotel information</h2>
          {hotel.highlights.length ? (
            <div className="row g-3 hotel-highlight-grid">
              {hotel.highlights.map((highlight) => (
                <div className="col-12 col-md-4" key={highlight.title}>
                  <article className="hotel-highlight">
                    <i className={`bi ${highlight.icon}`} aria-hidden="true" />
                    <h3>{highlight.title}</h3>
                    <p>{highlight.detail}</p>
                  </article>
                </div>
              ))}
            </div>
          ) : (
            <p className="hotel-details-pending">{hotel.overview}</p>
          )}
        </section>
        <section className="hotel-room-booking" id="book-rooms" aria-labelledby="room-booking-heading">
          <div className="room-booking-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> PLAN YOUR HOTEL BOOKING</p>
            <h2 id="room-booking-heading">Book rooms at {hotel.name}</h2>
            <p>Choose your dates and party size to prepare a room request.</p>
          </div>
          <form className="room-booking-form" onSubmit={submitRoomRequest}>
            <label>
              <span>Your name</span>
              <input type="text" name="guestName" autoComplete="name" minLength="2" maxLength="100" required />
            </label>
            <label>
              <span>Email address</span>
              <input type="email" name="guestEmail" autoComplete="email" maxLength="254" required />
            </label>
            <label>
              <span>Phone number</span>
              <input type="tel" name="guestPhone" autoComplete="tel" minLength="7" maxLength="25" required />
            </label>
            <label>
              <span>Check in</span>
              <input type="date" name="checkIn" min={getTodayDate()} required />
            </label>
            <label>
              <span>Check out</span>
              <input type="date" name="checkOut" min={getTodayDate()} required />
            </label>
            <label>
              <span>Rooms</span>
              <select name="rooms" defaultValue="1" required>
                <option value="1">1 room</option>
                <option value="2">2 rooms</option>
                <option value="3">3 rooms</option>
                <option value="4">4+ rooms</option>
              </select>
            </label>
            <label>
              <span>Guests</span>
              <select name="guests" defaultValue="2" required>
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="3">3 guests</option>
                <option value="4">4+ guests</option>
              </select>
            </label>
            <button className="button button-gold" type="submit" disabled={submitting}>
              {submitting ? "Sending request…" : "Send room request"} <i className="bi bi-arrow-right" />
            </button>
            {bookingMessage && (
              <div className={`room-booking-response${bookingError ? " booking-error" : ""}`} role="status" aria-live="polite">
                <p>{bookingMessage}</p>
              </div>
            )}
          </form>
        </section>
      </main>
      <footer className="hotel-detail-footer">
        <div className="page-shell">
          <span>THB Group of Hotels</span>
          <a href="/#discover">Back to all hotels <i className="bi bi-arrow-right" /></a>
        </div>
      </footer>
    </div>
  );
}

function RestaurantDetailsPage() {
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "The Hungry Bird | THB Group of Hotels";
  }, []);

  const submitTableRequest = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setBookingError(false);
    setBookingMessage("");
    setSubmitting(true);
    try {
      const result = await submitBookingRequest({
        bookingType: "table",
        propertySlug: "the-hungry-bird",
        guestName: String(formData.get("guestName")),
        guestEmail: String(formData.get("guestEmail")),
        guestPhone: String(formData.get("guestPhone")),
        bookingDate: String(formData.get("bookingDate")),
        bookingTime: String(formData.get("bookingTime")),
        guests: Number(formData.get("guests")),
      });
      setBookingMessage(
        result.notificationSent
          ? `Request ${result.bookingId} was received. The restaurant will contact you to confirm; this is not a confirmed reservation.`
          : result.propertyNotified
          ? `Request ${result.bookingId} was sent to the restaurant, but we couldn't email you a receipt. The restaurant will contact you to confirm; this is not a confirmed reservation.`
          : `Request ${result.bookingId} was saved, but the restaurant could not be notified. Please contact the restaurant to follow up; this is not a confirmed reservation.`,
      );
      form.reset();
    } catch (error) {
      setBookingError(true);
      setBookingMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="restaurant-details-page">
      <header className="site-header">
        <nav className="navbar page-shell" aria-label="Main navigation">
          <BrandMark />
          <a className="button button-dark" href="/#booking">
            <i className="bi bi-arrow-left" /> Back to dining
          </a>
        </nav>
      </header>
      <main>
        <section className="restaurant-detail-hero page-shell">
          <div className="restaurant-detail-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> RESTAURANT · RANCHI</p>
            <h1>The Hungry Bird</h1>
            <p>Seasonal plates, local ingredients, and a table worth lingering at.</p>
            <a className="button button-gold" href="#book-table">
              Book a table <i className="bi bi-arrow-down" />
            </a>
          </div>
          <div className="restaurant-hero-art">
            <PropertyArtwork variant="dining" />
            <span className="restaurant-art-caption">THE HUNGRY BIRD · RANCHI</span>
          </div>
        </section>

        <section className="restaurant-gallery-section">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> A CLOSER LOOK</p>
                <h2>A place to gather around good food.</h2>
              </div>
              <span className="section-note">The Hungry Bird · Ranchi</span>
            </div>
            <div className="restaurant-gallery">
              {[
                ["Dining room", "gallery-room"],
                ["Food & drinks", "gallery-dining"],
                ["A table for two", "gallery-table"],
                ["Gather together", "gallery-gather"],
              ].map(([caption, style]) => (
                <figure className="restaurant-gallery-item" key={caption}>
                  <div className={`restaurant-gallery-art ${style}`} aria-hidden="true">
                    <span />
                    <i /><i /><i />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className="gallery-note">Gallery artwork is a visual placeholder; hotel photography can be added later.</p>
          </div>
        </section>

        <section className="restaurant-booking-section" id="book-table">
          <div className="page-shell restaurant-booking-layout">
            <div className="restaurant-booking-copy">
              <p className="eyebrow eyebrow-light">SAVE A SEAT</p>
              <h2>Let’s get a table ready.</h2>
              <p>Choose a date, time, and party size to prepare a table request for The Hungry Bird.</p>
            </div>
            <form className="restaurant-booking-form" onSubmit={submitTableRequest}>
              <label>
                <span>Your name</span>
                <input type="text" name="guestName" autoComplete="name" minLength="2" maxLength="100" required />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" name="guestEmail" autoComplete="email" maxLength="254" required />
              </label>
              <label>
                <span>Phone number</span>
                <input type="tel" name="guestPhone" autoComplete="tel" minLength="7" maxLength="25" required />
              </label>
              <label>
                <span>Date</span>
                <input type="date" name="bookingDate" min={getTodayDate()} required />
              </label>
              <label>
                <span>Time</span>
                <input type="time" name="bookingTime" required />
              </label>
              <label>
                <span>Number of individuals</span>
                <select name="guests" defaultValue="2" required>
                  <option value="1">1 individual</option>
                  <option value="2">2 individuals</option>
                  <option value="3">3 individuals</option>
                  <option value="4">4 individuals</option>
                  <option value="5">5+ individuals</option>
                </select>
              </label>
              <button className="button button-gold" type="submit" disabled={submitting}>
                {submitting ? "Sending request…" : "Send table request"} <i className="bi bi-arrow-right" />
              </button>
              {bookingMessage && (
                <div className={`booking-response${bookingError ? " booking-error" : ""}`} role="status" aria-live="polite">
                  <p>{bookingMessage}</p>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
      <footer className="hotel-detail-footer">
        <div className="page-shell">
          <span>THB Group of Hotels</span>
          <a href="/#discover">Back to hotels and dining <i className="bi bi-arrow-right" /></a>
        </div>
      </footer>
    </div>
  );
}

const requestStatuses = ["pending", "contacted", "confirmed", "declined"];

function AdminDashboard() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [requestError, setRequestError] = useState("");
  const [notice, setNotice] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const isAdmin = session?.user?.app_metadata?.role === "admin";

  useEffect(() => {
    document.title = "Booking requests | THB Group of Hotels";
    if (!supabase) {
      setLoading(false);
      return undefined;
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setLoginError(`Could not restore admin session: ${error.message}`);
      setSession(data?.session ?? null);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoginError("");
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !isAdmin) return undefined;
    let active = true;
    setRequestError("");
    supabase
      .from("booking_requests")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setRequestError(`Could not load booking requests: ${error.message}`);
          return;
        }
        setRequests(data ?? []);
      });
    return () => { active = false; };
  }, [isAdmin]);

  const signIn = async (event) => {
    event.preventDefault();
    if (!supabase) return;
    setLoginError("");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setLoginError(`Sign-in failed: ${error.message}`);
      return;
    }
    if (data.user?.app_metadata?.role !== "admin") {
      await supabase.auth.signOut();
      setLoginError("This account does not have administrator access.");
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) setLoginError(`Could not sign out: ${error.message}`);
  };

  const updateStatus = async (requestId, status) => {
    if (!supabase || !requestStatuses.includes(status)) return;
    setUpdatingId(requestId);
    setRequestError("");
    setNotice("");
    const { data, error } = await supabase
      .from("booking_requests")
      .update({ status })
      .eq("id", requestId)
      .select("*")
      .single();
    if (error) {
      setRequestError(`Could not update request status: ${error.message}`);
    } else {
      setRequests((current) => current.map((request) => request.id === requestId ? data : request));
      setNotice("Request status updated.");
    }
    setUpdatingId("");
  };

  const renderRequests = (items) => (
    <div className="bookings-table-wrap">
      {items.length ? (
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Request</th>
              <th>Guest contact</th>
              <th>Details</th>
              <th>Submitted</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((request) => {
              const isRoom = request.booking_type === "room";
              const propertyName = request.property_slug === "archie-regency"
                ? "Hotel Archie Regency"
                : request.property_slug === "golden-leaf"
                ? "Hotel Golden Leaf"
                : "The Hungry Bird";
              const details = isRoom
                ? `${request.check_in} → ${request.check_out} · ${request.rooms} room(s), ${request.guests} guest(s)`
                : `${request.booking_date} at ${request.booking_time} · ${request.guests} guest(s)`;
              return (
                <tr key={request.id}>
                  <td>
                    <strong>{isRoom ? "Room request" : "Table request"}</strong>
                    <small>{propertyName}</small>
                    <small>{request.id}</small>
                  </td>
                  <td>
                    <strong>{request.guest_name}</strong>
                    <a href={`mailto:${encodeURIComponent(request.guest_email)}`}>{request.guest_email}</a>
                    <a href={`tel:${encodeURIComponent(request.guest_phone)}`}>{request.guest_phone}</a>
                  </td>
                  <td>{details}</td>
                  <td>{new Date(request.created_at).toLocaleString()}</td>
                  <td>
                    <select
                      aria-label={`Status for request ${request.id}`}
                      value={request.status}
                      disabled={updatingId === request.id}
                      onChange={(event) => updateStatus(request.id, event.target.value)}
                    >
                      {requestStatuses.map((status) => (
                        <option value={status} key={status}>{status[0].toUpperCase() + status.slice(1)}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <p className="admin-empty-state">No booking requests have been submitted yet.</p>
      )}
    </div>
  );

  if (loading) {
    return <main className="admin-login-page"><p role="status">Loading admin access…</p></main>;
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="admin-page">
        <aside className="admin-sidebar">
          <a className="admin-brand" href="/" aria-label="THB website home"><span>THB</span><small>HOTELS</small></a>
          <nav className="admin-nav" aria-label="Admin navigation">
            <a className="active" href="#requests"><i className="bi bi-calendar3" /><span>Booking requests</span></a>
          </nav>
          <div className="admin-profile">
            <span className="admin-avatar"><i className="bi bi-cloud-slash" /></span>
            <div><strong>Backend offline</strong><small>Setup required</small></div>
          </div>
        </aside>
        <main className="admin-main">
          <header className="admin-header">
            <div><p>THB GROUP OF HOTELS</p><h1>Booking requests</h1></div>
            <div className="admin-header-actions">
              <span className="admin-connection-status"><i /> Backend not connected</span>
              <a className="admin-view-site" href="/">View website <i className="bi bi-arrow-up-right" /></a>
            </div>
          </header>
          <div className="admin-content" id="requests">
            <section className="admin-stat-grid" aria-label="Request summary">
              <article className="admin-stat-card"><div className="admin-stat-icon blue"><i className="bi bi-calendar-check" /></div><div><p>Total requests</p><div className="admin-stat-value"><strong>—</strong></div></div></article>
              <article className="admin-stat-card"><div className="admin-stat-icon gold"><i className="bi bi-hourglass-split" /></div><div><p>Awaiting review</p><div className="admin-stat-value"><strong>—</strong></div></div></article>
            </section>
            <section className="admin-card bookings-card">
              <div className="admin-card-heading">
                <div><p>GUEST ENQUIRIES</p><h2>Recent booking requests</h2></div>
              </div>
              <p className="admin-setup-banner" role="status">
                <strong>Backend setup required.</strong> Connect Supabase to receive and manage real requests. See the “Configure the booking backend” section in the README.
              </p>
              <p className="admin-empty-state">Booking requests will appear here after the backend is configured.</p>
              <p className="admin-disclaimer">Requests are not confirmed reservations. The property must check availability and contact the guest.</p>
            </section>
          </div>
        </main>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <main className="admin-login-page">
        <form className="admin-login-card" onSubmit={signIn}>
          <BrandMark />
          <p className="eyebrow">THB GROUP OF HOTELS</p>
          <h1>Admin sign in</h1>
          <label>
            <span>Email address</span>
            <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>
            <span>Password</span>
            <input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </label>
          {loginError && <p className="booking-error" role="alert">{loginError}</p>}
          <button className="button button-gold" type="submit">Sign in</button>
          <a className="text-link" href="/">Back to website</a>
        </form>
      </main>
    );
  }

  const pendingCount = requests.filter((request) => request.status === "pending").length;
  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/" aria-label="THB website home"><span>THB</span><small>HOTELS</small></a>
        <nav className="admin-nav" aria-label="Admin navigation">
          <a className="active" href="#requests"><i className="bi bi-calendar3" /><span>Booking requests</span></a>
        </nav>
        <div className="admin-profile">
          <span className="admin-avatar">{session.user.email?.slice(0, 2).toUpperCase()}</span>
          <div><strong>{session.user.email}</strong><small>Administrator</small></div>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-header">
          <div><p>THB GROUP OF HOTELS</p><h1>Booking requests</h1></div>
          <div className="admin-header-actions">
            <a className="admin-view-site" href="/">View website <i className="bi bi-arrow-up-right" /></a>
            <button className="admin-view-site" type="button" onClick={signOut}>Sign out</button>
          </div>
        </header>
        <div className="admin-content" id="requests">
          <section className="admin-stat-grid" aria-label="Request summary">
            <article className="admin-stat-card"><div className="admin-stat-icon blue"><i className="bi bi-calendar-check" /></div><div><p>Total requests</p><div className="admin-stat-value"><strong>{requests.length}</strong></div></div></article>
            <article className="admin-stat-card"><div className="admin-stat-icon gold"><i className="bi bi-hourglass-split" /></div><div><p>Awaiting review</p><div className="admin-stat-value"><strong>{pendingCount}</strong></div></div></article>
          </section>
          <section className="admin-card bookings-card">
            <div className="admin-card-heading">
              <div><p>GUEST ENQUIRIES</p><h2>Recent booking requests</h2></div>
              <button className="admin-text-button" type="button" onClick={() => window.location.reload()}>Refresh <i className="bi bi-arrow-clockwise" /></button>
            </div>
            {requestError && <p className="admin-message booking-error" role="alert">{requestError}</p>}
            {notice && <p className="admin-message" role="status">{notice}</p>}
            {renderRequests(requests)}
            <p className="admin-disclaimer">Requests are not confirmed reservations. Check availability with the property before confirming.</p>
          </section>
        </div>
      </main>
    </div>
  );
}

function App() {
  const [activeType, setActiveType] = useState("hotel");
  const [location, setLocation] = useState("Ranchi");
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchMessage, setSearchMessage] = useState("");

  const visiblePlaces = useMemo(
    () => places.filter((place) => place.category === activeType),
    [activeType],
  );

  const featuredPlaces = useMemo(
    () => visiblePlaces.filter((place) => location === "All Locations" || place.location === location),
    [location, visiblePlaces],
  );
  const hotelSlug = window.location.pathname.match(/^\/hotels\/([^/]+)\/?$/)?.[1];
  const restaurantSlug = window.location.pathname.match(/^\/restaurants\/([^/]+)\/?$/)?.[1];
  const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin";

  const changeSlide = (direction) => {
    setSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const matches = featuredPlaces.length;
    const typeLabel = activeType === "hotel"
      ? matches === 1 ? "hotel" : "hotels"
      : matches === 1 ? "restaurant" : "restaurants";
    setSearchMessage(
      matches
        ? `${matches} ${typeLabel} to explore in ${location}.`
        : `We’re adding more ${typeLabel} in ${location}. Try another location.`,
    );
    document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
  };

  const closeMenu = () => setMenuOpen(false);

  if (isAdmin) {
    return <AdminDashboard />;
  }
  if (hotelSlug && hotelPages[hotelSlug]) {
    return <HotelDetailsPage hotel={hotelPages[hotelSlug]} />;
  }
  if (restaurantSlug === "the-hungry-bird") {
    return <RestaurantDetailsPage />;
  }

  return (
    <>
      <header className="site-header">
        <nav className="navbar page-shell" aria-label="Main navigation">
          <BrandMark />
          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} />
          </button>
          <div className={`nav-content ${menuOpen ? "is-open" : ""}`}>
            <div className="nav-links">
              <a className="nav-link active" href="#home" onClick={closeMenu}>Home</a>
              <a className="nav-link" href="#discover" onClick={closeMenu}>The Hotels</a>
              <a className="nav-link" href="#experiences" onClick={closeMenu}>Our Rooms</a>
              <a className="nav-link" href="#experiences" onClick={closeMenu}>Food &amp; Drinks</a>
              <a className="nav-link" href="#services" onClick={closeMenu}>Services</a>
            </div>
            <a className="button button-dark nav-book" href="#booking" onClick={closeMenu}>
              Book rooms <i className="bi bi-arrow-up-right" />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="hero-grid page-shell">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-line" /> {heroSlides[slide].eyebrow}
              </p>
              <h1>{heroSlides[slide].title}</h1>
              <p className="hero-description">{heroSlides[slide].description}</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#discover">
                  Explore hotels <i className="bi bi-arrow-right" />
                </a>
                <a className="text-link text-link-light" href="#story">
                  Our story <i className="bi bi-arrow-up-right" />
                </a>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="hero-moon" />
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-hills hill-back" />
              <div className="hero-hills hill-front" />
              <div className="hero-hotel">
                <div className="hotel-roof" />
                <div className="hotel-floors">
                  <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
                </div>
                <div className="hotel-entry" />
              </div>
              <div className="hero-water" />
              <span className="art-caption">A QUIETER KIND OF LUXURY <i className="bi bi-arrow-down-right" /></span>
            </div>
          </div>
          <div className="hero-controls">
            <button type="button" aria-label="Previous featured message" onClick={() => changeSlide(-1)}>
              <i className="bi bi-arrow-left" />
            </button>
            <div className="hero-dots" aria-label={`Featured message ${slide + 1} of ${heroSlides.length}`}>
              {heroSlides.map((item, index) => (
                <button
                  type="button"
                  key={item.eyebrow}
                  className={index === slide ? "is-active" : ""}
                  aria-label={`Show featured message ${index + 1}`}
                  aria-current={index === slide ? "true" : undefined}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
            <button type="button" aria-label="Next featured message" onClick={() => changeSlide(1)}>
              <i className="bi bi-arrow-right" />
            </button>
          </div>
        </section>

        <section className="booking-wrap page-shell" id="booking" aria-label="Find a hotel or restaurant">
          <form className="booking-panel" onSubmit={handleSearch}>
            <div className="booking-topline">
              <div>
                <p className="eyebrow">YOUR NEXT STOP</p>
                <h2>Where to?</h2>
              </div>
              <div className="booking-tabs" role="group" aria-label="Choose what to discover">
                <button
                  type="button"
                  className={activeType === "hotel" ? "selected" : ""}
                  aria-pressed={activeType === "hotel"}
                  onClick={() => { setActiveType("hotel"); setSearchMessage(""); }}
                >
                  <i className="bi bi-buildings" /> Hotels
                </button>
                <button
                  type="button"
                  className={activeType === "restaurant" ? "selected" : ""}
                  aria-pressed={activeType === "restaurant"}
                  onClick={() => { setActiveType("restaurant"); setSearchMessage(""); }}
                >
                  <i className="bi bi-cup-hot" /> Dining
                </button>
              </div>
            </div>
            <div className="booking-fields">
              <label className="booking-field destination-field">
                <span><i className="bi bi-geo-alt" /> Destination</span>
                <select value={location} onChange={(event) => { setLocation(event.target.value); setSearchMessage(""); }}>
                  <option>Ranchi</option>
                  <option>All Locations</option>
                </select>
              </label>
              <button
                className="search-button"
                type="submit"
                aria-label={activeType === "hotel" ? "Find Hotel" : "Find Restaurants"}
              >
                <i className="bi bi-search" />
                <span>{activeType === "hotel" ? "Find Hotel" : "Find Restaurants"}</span>
              </button>
            </div>
            {searchMessage && <p className="search-message" role="status">{searchMessage}</p>}
            <div className="popular-locations">
              <span>EXPLORE BY LOCATION</span>
              {["Ranchi", "All Locations"].map((city) => (
                <button type="button" key={city} onClick={() => { setLocation(city); setSearchMessage(""); }}>
                  {city}
                </button>
              ))}
            </div>
          </form>
        </section>

        <section className="discover-section page-shell" id="discover">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> {location.toUpperCase()} · JHARKHAND</p>
              <h2>{activeType === "hotel" ? "Hotels that feel like yours." : "Restaurants worth finding."}</h2>
            </div>
            <a className="text-link" href="#experiences">View all <i className="bi bi-arrow-right" /></a>
          </div>
          <div className="discover-intro">
            <p>Thoughtful places, handpicked for the way you like to travel.</p>
            {featuredPlaces.some((place) => place.rating) && (
              <div className="rating-legend"><span>★★★★★</span> Loved by our guests</div>
            )}
          </div>

          <div className="row g-4 property-grid">
            {featuredPlaces.length ? featuredPlaces.map((place, index) => (
              <div className={`col-12 ${featuredPlaces.length === 1 ? "col-md-8 col-lg-6" : featuredPlaces.length === 2 ? "col-md-6 col-lg-6" : "col-md-6 col-lg-4"}`} key={place.name}>
                <article className={`property-card ${index === 0 ? "property-card-featured" : ""}`}>
                  <div className="property-art-wrap">
                    <PropertyArtwork variant={place.variant} />
                    {place.label && <span className="property-label">{place.label}</span>}
                    <button className="save-button" type="button" aria-label={`Save ${place.name}`}>
                      <i className="bi bi-heart" />
                    </button>
                  </div>
                  <div className="property-info">
                    <div className="property-meta">
                      <span><i className="bi bi-geo-alt-fill" /> {place.location}, Jharkhand</span>
                      <span>{place.category === "hotel" ? "HOTEL" : "DINING"}</span>
                    </div>
                    <h3>{place.name}</h3>
                    {place.description && <p>{place.description}</p>}
                    <div className="property-bottom">
                      {place.rating && (
                        <div className="rating"><strong>{place.rating}</strong><span>★★★★★</span><small>({place.reviews})</small></div>
                      )}
                      <a
                        className="property-link"
                        href={place.slug
                          ? `/${place.category === "restaurant" ? "restaurants" : "hotels"}/${place.slug}`
                          : "#experiences"}
                      >
                        Discover <i className="bi bi-arrow-up-right" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            )) : (
              <div className="col-12">
                <div className="empty-state">
                  <i className="bi bi-compass" />
                  <h3>Something lovely is on its way.</h3>
                  <p>We don’t have a {activeType === "hotel" ? "hotel" : "restaurant"} listed in {location} just yet. Explore all locations instead.</p>
                  <button className="button button-dark" type="button" onClick={() => setLocation("All Locations")}>Explore All Locations</button>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="experiences-section" id="experiences">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> MORE TO MAKE OF YOUR VISIT</p>
                <h2>Little moments. Well considered.</h2>
              </div>
              <span className="section-note">The THB way of doing hospitality</span>
            </div>
            <div className="row g-3 experience-grid">
              <div className="col-12 col-md-4">
                <a className="experience-card experience-wellness" href="#services">
                  <span className="experience-icon"><i className="bi bi-stars" /></span>
                  <span className="experience-number">01 / RESET</span>
                  <strong>Make space<br />to unwind.</strong>
                  <span className="experience-arrow"><i className="bi bi-arrow-up-right" /></span>
                </a>
              </div>
              <div className="col-12 col-md-4">
                <a className="experience-card experience-dining" href="#services">
                  <span className="experience-icon"><i className="bi bi-cup-hot" /></span>
                  <span className="experience-number">02 / SAVOUR</span>
                  <strong>Good things<br />are on the table.</strong>
                  <span className="experience-arrow"><i className="bi bi-arrow-up-right" /></span>
                </a>
              </div>
              <div className="col-12 col-md-4">
                <a className="experience-card experience-gather" href="#services">
                  <span className="experience-icon"><i className="bi bi-people" /></span>
                  <span className="experience-number">03 / GATHER</span>
                  <strong>Bring everyone<br />a little closer.</strong>
                  <span className="experience-arrow"><i className="bi bi-arrow-up-right" /></span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="story-section page-shell" id="story">
          <div className="story-mark" aria-hidden="true">T</div>
          <div className="story-copy">
            <p className="eyebrow eyebrow-light">A NOTE FROM OUR FOUNDER</p>
            <h2>Hospitality should feel<br />like coming home.</h2>
            <p>We started THB with a simple thought: the best stays are the ones that make you feel seen. Every detail, every welcome, every shared meal is our way of making that feeling real.</p>
            <span className="founder-signature">Priya Soni <small>Founder, THB Group</small></span>
          </div>
          <div className="story-quote" aria-hidden="true">“</div>
        </section>

        <section className="services-strip page-shell" id="services" aria-label="Hotel services">
          <div><i className="bi bi-wifi" /><span>Always connected<small>Complimentary Wi-Fi</small></span></div>
          <div><i className="bi bi-cup-hot" /><span>Made with care<small>Dining for every mood</small></span></div>
          <div><i className="bi bi-door-open" /><span>Here for you<small>Thoughtful room service</small></span></div>
          <div><i className="bi bi-car-front" /><span>Arrive with ease<small>Convenient parking</small></span></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell">
          <div className="footer-main">
            <div className="footer-brand">
              <BrandMark />
              <p>Good stays. Good food.<br />A little more heart in everything.</p>
            </div>
            <div className="footer-column">
              <h2>EXPLORE</h2>
              <a href="#discover">Our hotels</a>
              <a href="#experiences">Dining</a>
              <a href="#services">Experiences</a>
            </div>
            <div className="footer-column">
              <h2>GET IN TOUCH</h2>
              <a href="tel:+919876543210"><i className="bi bi-telephone" /> +91 98765 43210</a>
              <a href="mailto:info@thbgroupofhotel.com"><i className="bi bi-envelope" /> info@thbgroupofhotel.com</a>
              <span>Ranchi, Jharkhand, India</span>
            </div>
            <div className="footer-invite">
              <p className="eyebrow eyebrow-light">SOMETHING GOOD IS WAITING</p>
              <a className="button button-gold" href="#booking">Find a hotel <i className="bi bi-arrow-right" /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} THB Group of Hotels</span>
            <span>Made for good stays in Jharkhand.</span>
            <div><a href="#home">Privacy</a><a href="#home">Terms</a></div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
