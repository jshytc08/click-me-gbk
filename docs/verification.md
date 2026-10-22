# Manual verification

Run `npm run check`, then inspect:

- Desktop, 390px, and 320px layouts: readable copy, intact artwork, usable buttons, no horizontal overflow.
- Tab navigation and Enter/Space activation with visible focus.
- Repeated first answers: cycling replies and stable button sizes.
- Celebration and replay: matching copy and predictable focus.
- Reduced motion: still artwork in every state.
- JavaScript disabled: readable note, hidden inactive controls.
- Network and console: local assets load without errors.

Browser tests cover main behavior and overflow. Human inspection remains useful for visual balance and screen reader announcement quality.
