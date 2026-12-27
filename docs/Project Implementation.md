# Project implementation

## Implemented in the repository

- Responsive React/Vite website with home, discovery, hotel details, and Hungry Bird pages.
- Hotel room and restaurant table request forms.
- Supabase client wrapper and explicit unconfigured-backend behavior.
- Supabase SQL migration for request storage, validation constraints, rate limiting, and admin-only RLS access.
- `booking-request` Edge Function for input checks, rate limiting, request insertion, and optional Resend emails.
- `/admin` experience with a backend-unavailable state, Supabase admin sign-in, request list, and status updates.
- Setup and operational guidance in the root README and this docs folder.

## Still required before real bookings

1. Create a Supabase project and set frontend URL/anon key locally and in the deployment platform.
2. Apply the migration and deploy the Edge Function.
3. Configure exact production website origins in function secrets.
4. Verify a sender domain in Resend and configure function secrets.
5. Create an Auth user, set its `app_metadata.role` to `admin`, and confirm access control.
6. Test booking creation, notifications, admin access, status updates, and failure handling in a non-production project.
7. Deploy the site and monitor it.

## Not included

Live availability, overbooking prevention, property management system, pricing, payments, confirmed reservations, SMS/WhatsApp, production hosting procurement, and property photography.

See [Setup.md](./Setup.md) for execution steps and [Testing & QA.md](./Testing%20%26%20QA.md) for release checks.
