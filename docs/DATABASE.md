# Database

Schema is maintained in `supabase/migrations/20261226000000_booking_requests.sql`. Apply migrations through Supabase CLI; do not make undocumented production-only schema changes.

## `public.booking_requests`

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | `uuid` | Generated request reference and primary key. |
| `booking_type` | `text` | `room` or `table`. |
| `property_slug` | `text` | `archie-regency`, `golden-leaf`, or `the-hungry-bird`. |
| `guest_name` | `text` | Guest name, 2–100 characters. |
| `guest_email` | `text` | Guest email, up to 254 characters. |
| `guest_phone` | `text` | Guest phone, 7–25 characters. |
| `check_in`, `check_out` | `date` | Room request stay; checkout must be after check-in. |
| `rooms`, `guests` | `smallint` | Requested room/guest count. |
| `booking_date`, `booking_time` | `date`, `time` | Table request date/time. |
| `status` | `text` | `pending`, `contacted`, `confirmed`, or `declined`; defaults to `pending`. |
| `created_at` | `timestamptz` | Database insertion time. |

Check constraints make room-specific and table-specific fields mutually exclusive and restrict properties and counts.

## `public.booking_request_rate_limits`

Stores a SHA-256 digest of the client address, a rate window start, and request count. Raw IP addresses are not stored in this table. Expired entries older than one day are pruned on new rate-limit calls.

## Access control

- RLS is enabled on both tables.
- Anonymous and authenticated clients cannot insert requests directly; public creation happens through the Edge Function.
- Authenticated users can select requests and update only the `status` column if their JWT's `app_metadata.role` is `admin`.
- The service-role key bypasses RLS and must remain in server-side function secrets.
- The rate-limit RPC is executable only by `service_role`.

## Operational notes

- Requests are inquiries, not inventory reservations.
- The current schema has no room catalog, prices, capacity, payment records, or audit trail.
- Back up and retain guest personal information according to the operator's privacy policy and applicable law.
