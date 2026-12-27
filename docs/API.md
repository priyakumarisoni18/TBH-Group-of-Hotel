# API

## `booking-request`

Supabase Edge Function path:

```text
POST {SUPABASE_URL}/functions/v1/booking-request
```

The Supabase client adds the anon key and required function headers. Browser origins must be listed in `ALLOWED_ORIGINS`.

### Room request

```json
{
  "bookingType": "room",
  "propertySlug": "archie-regency",
  "guestName": "Guest Name",
  "guestEmail": "guest@example.com",
  "guestPhone": "+91 9876543210",
  "checkIn": "2030-01-10",
  "checkOut": "2030-01-12",
  "rooms": 1,
  "guests": 2
}
```

`propertySlug` can be `archie-regency` or `golden-leaf`. Counts are integers 1–4. Check-in must be today or later; checkout must be after check-in.

### Table request

```json
{
  "bookingType": "table",
  "propertySlug": "the-hungry-bird",
  "guestName": "Guest Name",
  "guestEmail": "guest@example.com",
  "guestPhone": "+91 9876543210",
  "bookingDate": "2030-01-10",
  "bookingTime": "19:00",
  "guests": 2
}
```

Table party size is an integer 1–5. Date must be today or later; time uses 24-hour `HH:mm`.

### Success response

HTTP `201` means the request was persisted. It does not mean the booking is confirmed.

```json
{
  "bookingId": "generated-uuid",
  "propertyNotified": true,
  "guestNotified": true,
  "notificationSent": true
}
```

Email flags may be false when Resend is not configured or delivery fails. The request remains saved if email delivery fails.

### Errors

- `400` — invalid JSON or booking details.
- `403` — origin is not allowed.
- `405` — method is not allowed.
- `413` — request body is too large.
- `429` — rate limit exceeded (five requests per IP hash per 15-minute window).
- `503` — rate limiter, database, or booking service is unavailable.

Error body:

```json
{ "error": "Human-readable explanation." }
```

## Admin data API

There is no custom admin HTTP endpoint. After Supabase Auth sign-in, the browser Supabase client reads `booking_requests` and updates only `status`. Postgres RLS authorizes these operations based on the server-managed `app_metadata.role = admin` claim.
