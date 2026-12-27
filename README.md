# THB Group of Hotels

Responsive hotel and dining website built with React and Vite.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Current booking behavior

Hotel room and restaurant table forms submit booking requests to Supabase. Requests are stored with a `pending` status, emailed to the property and guest when Resend is configured, and can be reviewed in the protected `/admin` page.

Requests are not confirmed reservations. The property must check availability and contact the guest. Live room inventory, table capacity, and payments are not included.

## Configure the booking backend

1. Create a Supabase project and copy `.env.example` to `.env`. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the project API settings.
2. From the project root, link the Supabase project and apply the database migration:

   ```bash
   npx supabase login
   npx supabase link --project-ref your-project-id
   npx supabase db push
   ```

3. Configure email through Resend. Verify the sender domain, then set the function secrets and allow the deployed website origin:

   ```bash
   npx supabase secrets set RESEND_API_KEY=your-resend-key
   npx supabase secrets set BOOKING_NOTIFICATION_EMAIL=hotel-admin@example.com
   npx supabase secrets set BOOKING_FROM_EMAIL=bookings@your-verified-domain.com
   npx supabase secrets set ALLOWED_ORIGINS=https://your-website.example,http://localhost:5173,http://127.0.0.1:5173
   npx supabase functions deploy booking-request
   ```

   `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided to deployed Supabase Edge Functions by Supabase. Never add the service-role key to the frontend or `.env`.
4. Create an admin user in Supabase Auth. After creating that user, grant the admin role from the Supabase SQL Editor (replace the email):

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@example.com';
   ```

   Sign in at `/admin` again after the role is set. Only accounts with this server-managed role can view requests or change their status.

Until Supabase and Resend are configured, booking submissions will report that the service is not configured rather than pretending a request was received.
