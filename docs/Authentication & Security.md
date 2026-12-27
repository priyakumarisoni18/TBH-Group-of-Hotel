# Authentication and security

## Admin authentication

- Admins sign in through Supabase Auth at `/admin`.
- Access requires `app_metadata.role = admin`. This is server-managed metadata; do not use user-editable `user_metadata` as an authorization claim.
- Postgres RLS policies enforce the role for reads and status updates. Hiding UI is not a security boundary.
- A new/changed role claim may require signing in again to refresh the JWT.

## Secrets

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are public client configuration, not secrets.
- `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, and email configuration belong only in Supabase Edge Function secrets.
- Never commit `.env`; keep only `.env.example` with placeholders. Never expose service role keys in browser code.

## Booking request protections

- Enforce type, property slug, date, contact, and count validation in the Edge Function and database.
- Restrict CORS origins using `ALLOWED_ORIGINS`.
- Apply rate limiting before writes.
- Escape guest-provided values placed into HTML email.
- Give anonymous callers no direct table access; accept public submissions through the function only.
- Admin users can update only request status, not guest or booking fields.

## Personal information

Booking requests contain guest contact details. Restrict access, retain only as long as operationally necessary, avoid copying production data to test environments, and provide appropriate privacy notices and retention procedures before launch.

## Remaining production hardening

- Confirm CORS allowed-origin behavior with the actual deployment and custom domains.
- Add monitoring/alerting and a documented backup/retention policy appropriate to the business.
- Consider CAPTCHA/abuse controls and stricter request-body handling before public launch.
- Review legal/privacy obligations for the target region.
