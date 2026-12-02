# WaveLab: Project Status

Last updated: 2 December 2026

## Completed

### Session 1: Homepage
- Sticky header with logo and working navigation (Home, Simulations, About, Start exploring)
- Mobile menu with open and close, Escape to close, and highlighting of the section in view
- Hero: "Explore Physics Beyond Textbooks" with the subtitle and two buttons
- Hero background: live two-source wave interference on canvas. The violet source follows the pointer or a tap. It pauses when off screen and shows a still frame if reduced motion is on
- Five simulation cards, each with its own SVG illustration, description and Open Simulation button:
  - Simple Harmonic Motion
  - Projectile Motion
  - Young's Double Slit Experiment
  - Electric Field and Charges
  - Photoelectric Effect
- Open Simulation shows a "still being built" notice. A registry in `app.js` switches a card to a real page when its `url` is set
- About WaveLab section
- Responsive layout: 3 + 2 cards on desktop, 2 columns on tablet, 1 column on phones
- Accessibility basics: keyboard focus styles, ARIA labels, reduced-motion support

## Design tokens
- Background `#060b1a`, raised surface `#0a1230`, text `#e8eefc`, muted `#97a6c7`
- Accents: cyan `#22d3ee`, violet `#8b5cf6`
- Font: Sora (Google Fonts) with system fallback

## Not done yet
- All five simulations
- Shared simulation page layout (canvas area, controls panel, readouts)

## Next task: Session 2
Build the shared simulation shell and the first simulation.

1. Create `simulations/` with a reusable page layout: header with a back link to the homepage, a canvas area, a controls panel with sliders, and a live readouts panel. It must work on phones.
2. Build **Simple Harmonic Motion** inside it: mass on a spring, sliders for mass, spring constant, amplitude and damping, a displacement-time graph, and energy readouts.
3. Set `"shm"` url in the `SIMULATIONS` list in `app.js` and remove its "Coming soon" tag.

Remaining order after that: Projectile Motion, Young's Double Slit, Electric Field and Charges, Photoelectric Effect.

## Notes
- Files must stay in one folder for now. `simulations/` is added in Session 2.
- Open `index.html` by double-click. No build step.
