# Product details update

Added category detail routes for all six product families:

- `/products/solar-panels`
- `/products/solar-inverters`
- `/products/solar-batteries`
- `/products/rv-inverters`
- `/products/charge-controllers`
- `/products/solar-systems`

Each detail page includes:

- Category hero and local reference image
- Public reference series list
- Explicit pending-CHUNYUN-approval status
- No unverified specifications, prices, certifications, contact details or production claims
- Inquiry CTA
- Product brief next-step section
- Mobile single-column layout

Verification:

- `vite build`: passed.
- `/products`: 6/6 category links visible.
- `/products/solar-panels` desktop: non-empty, image loaded, series visible, CTA visible, no overflow.
- `/products/solar-panels` mobile 375px: single column, no overflow, bottom reachable.
- Unknown category: designed 404, non-empty, no overflow.
- Blocking runtime errors: 0.
- Console warnings: 0.
