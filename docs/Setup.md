# Setup

## Local frontend

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the Vite URL (normally `http://localhost:5173`). Build with `npm run build`.

## Connect Supabase

1. Create a Supabase project. Copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the Supabase project's API settings. These public client values are not service secrets.
3. Install or invoke the Supabase CLI, log in, link the project, and apply the checked-in migration:

   ```bash
   npx supabase login
   npx supabase link --project-ref your-project-id
   npx supabase db push
   ```

4. Configure Edge Function secrets. Use real values only in the Supabase dashboard/CLI secret manager, never in source control:

   ```bash
   npx supabase secrets set RESEND_API_KEY=your-resend-key
   npx supabase secrets set BOOKING_NOTIFICATION_EMAIL=hotel-admin@example.com
   npx supabase secrets set BOOKING_FROM_EMAIL=bookings@your-verified-domain.com
   npx supabase secrets set ALLOWED_ORIGINS=https://your-live-site.example,http://localhost:5173,http://127.0.0.1:5173
   ```

5. Deploy the function:

   ```bash
   npx supabase functions deploy booking-request
   ```

   Supabase provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` inside deployed functions. Do not set either in the Vite frontend.

## Create an administrator

1. Create a user in Supabase Dashboard → Authentication → Users.
2. Assign a server-managed role from the Supabase SQL Editor (replace the email):

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@example.com';
   ```

3. Sign in at `/admin`. If the user already had a session, sign out and sign in again to refresh the JWT claims.

## Hosting

Build the static site with `npm run build` and deploy the output directory `dist` to a static host. Configure SPA fallback/rewrite behavior so nested routes such as `/admin` and `/hotels/archie-regency` serve `index.html`. Set the Vite environment variables in the host's build configuration and add the exact production origin to `ALLOWED_ORIGINS`.

## Before launch

Follow the [Testing & QA.md](./Testing%20%26%20QA.md) checklist. A free-tier project may pause after inactivity; check current provider plans for uptime and retention requirements.
