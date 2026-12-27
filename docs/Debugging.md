# Debugging

## Local site will not start

```bash
npm install
npm run dev
```

Check that Node.js is installed and that another process is not already using the Vite port. Use the URL printed by Vite.

## Build errors

```bash
npm run build
```

Read the first compiler error and its file/line before changing code. Check JSX syntax and import paths. Use `git diff --check` to find whitespace errors.

## Booking form says backend is not configured

- Confirm `.env` exists locally (it is ignored by Git).
- Check `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- Restart Vite after changing `.env`, because Vite reads these values at startup/build time.
- Ensure deployment build variables are configured for the production site.

## Function returns an error

- Check Supabase Edge Function logs for `booking-request`.
- Verify the SQL migration is applied and the function is deployed.
- Check `ALLOWED_ORIGINS` exactly matches the browser origin (scheme, host, and port).
- Confirm Supabase function service environment is present; never paste service-role keys into browser tools or chat.
- A `400` generally indicates invalid input; `403` indicates origin rejection; `429` indicates rate limiting; `503` points to storage/rate-limiter configuration or availability.

## Request saved, but email is missing

- Check function logs for property or guest notification failure.
- Verify Resend API key, verified sender, destination email, and provider logs.
- Email failure after insert does not mean the request was lost. Search the admin list by request ID before asking a guest to resubmit.

## Admin cannot sign in or see requests

- Confirm the Supabase project URL and anon key match the deployed backend.
- Confirm the user exists in Supabase Auth and has server-managed `app_metadata.role = admin`.
- Sign out and sign back in to refresh the JWT after a role change.
- Check browser network responses and Supabase Auth/Postgres logs; RLS intentionally blocks non-admin reads and updates.

## Reports and privacy

Redact tokens, keys, guest names, emails, phone numbers, and other personal data before sharing logs or error output.
