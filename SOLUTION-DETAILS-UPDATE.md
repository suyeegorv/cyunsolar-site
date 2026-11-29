# Solution details update

Added detail routes for the four public solution categories:

- `/solutions/off-grid-solar-system`
- `/solutions/on-grid-solar-system`
- `/solutions/rv-solar-system`
- `/solutions/solar-pump-system`

Each detail page includes:

- Solution title and context
- Local reference image
- Three planning questions
- Explicit boundary that the page is a planning framework, not an unsupported project claim
- Project brief CTA
- Inquiry next step
- Responsive single-column mobile layout

Verification:

- `vite build`: passed.
- `/solutions`: 4/4 detail entrances visible.
- `/solutions/rv-solar-system` desktop: non-empty, image loaded, 3 questions, CTA visible, no overflow.
- `/solutions/rv-solar-system` mobile 375px: single column, no overflow, CTA reachable.
- Unknown solution: designed 404, non-empty, no overflow.
- Blocking runtime errors: 0.
- Non-blocking React Router future-flag warnings remain.
