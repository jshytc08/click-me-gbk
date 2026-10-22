# Architecture

Production uses static HTML, CSS, and a deferred script. No build, backend, tracking, or persistent storage is needed.

## Interaction invariants

- Initial state offers two honest answers with stable button sizes.
- “Oo, medyo” cycles through three supportive replies with a bounded index.
- “Hindi na” updates the heading, description, image, and live status, hides choices, and focuses replay.
- Replay restores initial copy, image, reply index, and choices, then focuses the first answer.
- Reduced motion replaces GIFs with a local still illustration, including after preference changes.
- Without JavaScript, a readable note replaces inactive controls.

State lasts only for the current page session. All assets are local. Copy belongs in HTML and the reply list in `js/script.js`; presentation belongs in CSS. Insert messages as text, not HTML.
