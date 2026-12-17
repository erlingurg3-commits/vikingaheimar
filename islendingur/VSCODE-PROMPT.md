# Prompt for VS Code — animate the "What to expect" page

Unzip `islendingur-handoff.zip` into the repo first, so these files exist:

- `public/art/ship.svg`, `public/art/helmsman.svg`, `public/art/shipwright.svg`, `public/art/oak-and-nails.svg`, `public/art/course.svg`, `public/art/voyage-days.svg`
- `app/what-to-expect/islendingur-hero.css`

Then paste this into the VS Code agent:

---

Redesign `/what-to-expect` (route + client component under `app/what-to-expect/`) so it is no longer a flat 3×3 card grid. Keep every existing question card, its copy, and the "Ask Gunnbjörn →" link and behaviour exactly as they are. Keep the header, footer and nav item untouched.

Add, in this order:

1. **Animated hero above the intro.** Inline the SVG from `public/art/ship.svg` (read the file and paste the markup into a React component `app/what-to-expect/ShipHero.tsx`, wrapped in `<div className="art draw" id="hero-art">`). Import `islendingur-hero.css` in that component. The CSS already does two things: every `<path>` has `pathLength="1"`, so `.draw path` draws itself on (staggered by group id: waves → hull → mast → sail → shields → spray → sky), and after ~2.8 s the ship pitches (`#ship`), the sail bellies (`#sail`), the three wave bands swell out of phase (`#waves-front/mid/back`), spray pulses and gulls drift. It respects `prefers-reduced-motion`. Place the hero full-width under the header, with the existing "WHAT TO EXPECT / Questions you'll leave answered." heading and intro paragraph laid over the top-left of it (same fonts and colours as now). Background stays `#0d0c0a`.

2. **Spot illustrations on the cards.** Replace the top gold border of each card with a small line-art illustration (120 px, top-left, above the headline). Map them: helmet card → `helmsman.svg`; Íslendingur/2000 card → `ship.svg` (cropped: wrap in a 3:1 box, `overflow:hidden`, scale 0.5); Columbus card → `course.svg`; sword/sixteen cows → `shipwright.svg`; 30,000 iron rings → `oak-and-nails.svg`; sail-made-by-a-woman → `voyage-days.svg`. Cards without a mapped drawing keep the gold border. Inline each SVG the same way (no `<img>` — the paths must be in the DOM for the draw-on).

3. **Scroll-triggered draw-on for the cards.** Add a small `useInView` hook (IntersectionObserver, threshold 0.35, fire once) that adds the `draw` class to the card's illustration when it enters the viewport, so each drawing draws itself as you scroll. Stagger sibling cards in the same row by 120 ms via `animation-delay`. The hero draws on load, not on scroll.

4. **Space between the cards.** Increase the grid gap to 40 px and card padding to 32 px; body copy stays at its current size; add `border-top: 1px solid rgba(255,255,255,0.08)` and 96 px of vertical padding above the grid so the hero and the grid read as separate sections.

Constraints: no new dependencies; all SVG stays stroke-only (`#e8dcc8`, 2.5 px, accent `#c8874a`) — do not add fills, gradients, glows or shadows; keep the site's existing fonts (Norse for headings via `var(--font-display)`, Sora for body); do not touch pricing, booking or the Gunnbjörn integration. Run `npm run lint` and `npm run build` and fix anything they report. Then show me the page at `localhost:3000/what-to-expect`.
