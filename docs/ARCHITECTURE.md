# Architecture

## Stack

- React 19 and Vite frontend.
- Bootstrap 5 and Bootstrap Icons, with custom CSS.
- Supabase JavaScript client for browser Auth and Edge Function calls.
- Supabase Postgres for booking requests.
- Supabase Edge Function `booking-request` for public request validation and persistence.
- Resend for optional property and guest email notifications.

## Request flow

```text
Guest browser
  -> React room/table form
  -> Supabase Edge Function: booking-request
      -> validate payload and allowed Origin
      -> hash client address and consume rate limit
      -> insert pending request using server-only service role
      -> optionally send property and guest emails using Resend
  <- request ID and notification delivery flags

Admin browser
  -> Supabase Auth sign-in
  -> query/update booking_requests using anon key + admin JWT
  -> Postgres RLS checks app_metadata.role = admin
```

## Boundaries and trust

- Browser code is public. `VITE_*` values are compiled into the client and are not secrets. Only the Supabase URL and anon/publishable key belong there.
- Edge Function secrets (`SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, notification addresses, allowed origins) must be configured as Supabase function secrets.
- The Edge Function uses the service role only on the server to insert public requests and invoke the rate-limit RPC.
- Admin reads and status updates use the signed-in user's JWT and database RLS; the browser must never receive the service-role key.
- Email is best-effort after the database insert. A failed email does not erase the saved request; the response indicates notification status.

## Deployment dependencies

The repository contains the client integration, SQL migration, Edge Function, and configuration. It does not contain a configured Supabase project, deployed function, verified Resend sender, production environment values, or production hosting setup.

For exact steps, see [Setup.md](./Setup.md), [DATABASE.md](./DATABASE.md), and [API.md](./API.md).
