# Product Requirements Document

## Product

THB Group of Hotels is a responsive property discovery website for the group's Ranchi hotels and dining. It gives guests a way to learn about properties and submit room or table booking requests.

## Problem and goals

- Present hotel and restaurant information in one branded website.
- Let a guest submit a request without requiring a phone call as the only path.
- Give authorized staff a private place to review incoming requests and update their status.
- Make it clear that submitting a request does not reserve a room or table.

## Users

- **Guest:** discovers hotels/dining and submits a request with contact details and preferred dates.
- **Property staff:** receives request notifications, checks availability outside the system, contacts the guest, and records the request status.
- **Administrator:** signs in to the admin page and manages request statuses.

## Functional requirements

1. Provide responsive home, hotel detail, and restaurant detail pages.
2. Provide Ranchi and All Locations discovery filters.
3. Offer room-request forms for Hotel Archie Regency and Hotel Golden Leaf.
4. Offer a table-request form for The Hungry Bird.
5. Validate form input in the browser and again in the server-side booking function.
6. Store accepted requests as `pending`.
7. Notify the property and guest by email when Resend is configured.
8. Allow authenticated admins with a server-managed admin role to read requests and update status to `pending`, `contacted`, `confirmed`, or `declined`.
9. Show explicit setup, validation, and submission errors; never show a success state when storage failed.

## Non-functional requirements

- Keep service-role and email-provider secrets server-side only.
- Apply database row-level security to booking data.
- Restrict browser requests to configured website origins.
- Apply basic request-rate limiting.
- Use semantic, keyboard-accessible forms and visible submission feedback.
- Do not claim a request is a confirmed reservation.

## Out of scope

- Live room inventory, table capacity, or automatic availability checks.
- Automatic booking confirmation, cancellation policies, or pricing.
- Payment collection, refunds, invoices, or gateway reconciliation.
- PMS/channel-manager integrations.
- SMS, WhatsApp, or push notifications.
- Customer self-service booking history.
- MCP server connection; see [MCP Connection.md](./MCP%20Connection.md).

## Acceptance criteria

- A valid room/table request is stored and returns a request ID.
- Invalid, rate-limited, or failed requests receive an error and are not represented as successful.
- The admin page requires an authenticated user with the `app_metadata.role = admin` claim to view or change requests.
- Property staff still checks availability and contacts the guest before marking a request confirmed.
