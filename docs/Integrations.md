# Integrations

| Service | Purpose | Current repository state | Required before production |
| --- | --- | --- | --- |
| Supabase Postgres | Store booking requests and rate-limit counters | SQL migration checked in | Create project and apply migration |
| Supabase Edge Functions | Validate and persist public booking requests | `booking-request` function checked in | Configure secrets and deploy |
| Supabase Auth | Admin sign-in | Client UI and RLS role check implemented | Create project user and assign server-managed admin role |
| Resend | Email property and guest when a request is saved | API calls implemented | Verify sender domain and configure API key/addresses |
| Static web host | Serve Vite build | No hosting provider configured in repository | Choose host, deploy `dist`, configure SPA fallback and build env |
| MCP | Optional AI/tool integration | Not connected | No action unless a separate approved requirement exists |
| Payment provider | Collect booking payment | Not implemented | Out of scope until provider and payment workflow are selected |

## Resend environment secrets

- `RESEND_API_KEY`
- `BOOKING_NOTIFICATION_EMAIL`
- `BOOKING_FROM_EMAIL` (must use the verified sender/domain)

Email is best effort. A request is stored before notification attempts; the API reports whether the property and guest notifications were sent. Configure monitoring for function logs and notification failures.

## Future integrations

Do not add a payment, PMS, channel manager, SMS, or WhatsApp integration until provider credentials, business rules, cancellation/refund policy, and operational ownership are specified.
