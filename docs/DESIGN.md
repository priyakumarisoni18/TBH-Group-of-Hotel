# Design guide

## Experience principles

- Calm, premium hospitality visual tone with clear calls to action.
- Mobile-first readable layouts and responsive navigation.
- Use the existing brand logo and CSS-rendered property artwork where supplied photography is unavailable.
- Be honest about placeholder imagery and the request-only booking model.

## Current page map

- `/` — home, property discovery, experiences, contact details.
- `/hotels/archie-regency` — Archie Regency information and room request form.
- `/hotels/golden-leaf` — Golden Leaf information and room request form.
- `/restaurants/the-hungry-bird` — restaurant overview, illustrative gallery, table request form.
- `/admin` — backend status, admin sign-in, and protected booking request management.

## Visual system

- React with custom CSS and Bootstrap utilities.
- Existing stylesheet: `src/styles.css`; shared page and brand components live in `src/App.jsx`.
- Use existing CSS variables, button classes, spacing, and card patterns before introducing new styles.
- Keep forms labeled, provide focus indication, use `role="status"` for routine outcomes and `role="alert"` for errors.
- Do not add property ratings, amenities, prices, photographs, or claims unless the business supplies them.

## Booking UX

- Collect only request essentials: guest name, email, phone, dates/time, and requested rooms/party size.
- Disable the submit button while an API request is in flight.
- Show the request reference only after the backend confirms persistence.
- State clearly that the property must verify availability and confirm.
- An unconfigured backend must show an explicit error/setup message, not a fake success.

## Future visual work

- Replace CSS artwork with licensed, property-approved photography.
- Verify factual hotel copy and provide approved prices, hours, and contact details.
- Design loading, empty, error, and small-screen states for every new data-backed view.
