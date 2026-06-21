# UI Style Guide

## Colors

Defined in `tailwind.config.js` (and mirrored in
`src/assets/styles/variables.css` for plain CSS use):

| Token | Hex | Use |
|---|---|---|
| `midnight` | `#0A0A0C` | Primary background |
| `charcoal` | `#141417` | Secondary surface (alternating sections, footer) |
| `graphite` | `#1E1E22` | Card/input surfaces |
| `steel` | `#2A2A30` | Borders, dividers |
| `gold` | `#C9A656` | Primary accent — CTAs, links, highlights |
| `gold-light` | `#E4CD8C` | Gold hover/gradient endpoint |
| `gold-dark` | `#9C7F3A` | Gold gradient start, scrollbar hover |
| `platinum` | `#D8D8DC` | Secondary/muted text |
| `ivory` | `#F5F4F0` | Primary text on dark backgrounds |
| `electric` | `#3B82F6` | Secondary accent (sparingly — e.g. status badges) |

**Rule:** every screen is dark (`midnight`/`charcoal`/`graphite`). Gold
is the only "loud" color — used for emphasis, not decoration. Status
colors (emerald/amber/rose, via Tailwind defaults) are reserved
strictly for car status badges (`available`/`reserved`/`sold`) and form
feedback (success/error messages).

## Typography

Two font families, loaded via Google Fonts in `index.html`:

- **Display:** `'Cormorant Garamond', serif` — all headings (`h1`–`h4`),
  applied automatically via `globals.css`. Elegant, editorial feel.
- **Sans:** `'Inter', sans-serif` — body text, UI labels, buttons,
  forms. Applied as the `body` default.

| Element | Size (Tailwind) | Weight |
|---|---|---|
| Hero H1 | `text-5xl` → `text-7xl` (responsive) | `font-semibold` |
| Section H2 | `text-4xl` → `text-5xl` | `font-semibold` |
| Card title (H3) | `text-xl` | `font-semibold` |
| Body text | `text-base` / `text-sm` | `font-normal` |
| Eyebrow labels | `text-xs`, `uppercase`, `tracking-[0.25em]` to `[0.3em]` | `font-semibold`, gold color |

## Spacing

- Section vertical padding: `py-24` (desktop), sections never touch
  edge-to-edge without breathing room.
- Container: `.container-premium` class — `max-width: 1440px`,
  responsive horizontal padding via `clamp()` (defined in
  `variables.css` as `--gutter`).
- Card padding: `p-6` to `p-8` depending on card prominence.
- Grid gaps: `gap-6` to `gap-8` for card grids; `gap-4` for tighter
  groupings (filters, spec chips).

## Buttons

Single `<Button>` component (`components/common/Button.jsx`) wrapping
`<MagneticButton>`, with three variants:

| Variant | Style | Use |
|---|---|---|
| `primary` | Solid gold background, midnight text, gold glow shadow | Main CTAs ("Book a Test Drive", form submits) |
| `outline` | Gold border, transparent background | Secondary actions ("View All Cars") |
| `ghost` | No border/background, text-only with gold hover | Tertiary/inline actions |

All buttons: `rounded-full`, `px-7 py-3`, `text-sm font-medium
tracking-wide`, with the magnetic cursor-follow hover effect (see
`ANIMATION_SYSTEM.md`).

## Cards

`.glass-card` utility class (`globals.css`):
```css
background: rgba(30, 30, 34, 0.55);
border: 1px solid rgba(216, 216, 220, 0.08);
backdrop-filter: blur(14px);
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);
```
Used for: feature cards (`WhyChooseUs`), testimonial cards, car cards
(combined with image + content layout), forms, admin stat
cards/tables. Corner radius: `rounded-2xl` (1rem) throughout for
consistency.

## Forms

- Inputs: `bg-graphite`, `border border-steel`, `rounded-lg`,
  `px-4 py-3`, `text-sm text-ivory`, focus state switches border to
  `gold` (`focus:border-gold`).
- Labels: `text-sm text-platinum/70`, positioned above the input with
  `mb-2`.
- Validation/feedback messages: `text-emerald-400` for success,
  `text-rose-400` for errors — never repurpose the gold accent for
  status messaging.

## Admin Panel UI

Distinct from the public site only in layout, not palette — same dark
theme, same `.glass-card`/button styles. Structural differences:

- Persistent left `<Sidebar>` (`w-64`, `bg-charcoal`) instead of a top
  Navbar.
- Data-dense `<CarTable>` instead of card grids, for scannability.
- `<DashboardStats>` reuses the same `.glass-card` + `<AnimatedCounter>`
  pattern as the public `ShowroomExperience` stats, for visual
  consistency between public and admin contexts.

## Responsive Behavior

- Breakpoints follow Tailwind defaults (`sm`, `md`, `lg`, `xl`).
- Navbar collapses to a hamburger + slide-down drawer below `md`.
- Card grids: 1 column (mobile) → 2 columns (`sm`) → 3 columns (`lg`)
  for car/testimonial grids; 1 → 2 → 4 for `WhyChooseUs` and dashboard
  stats.
- Hero text scales via responsive Tailwind classes
  (`text-5xl sm:text-6xl lg:text-7xl`) rather than fixed `vw` units, to
  avoid runaway sizing on ultra-wide screens.
- Admin sidebar is fixed-width and always visible in this starter;
  consider adding a collapsible/mobile drawer variant if admin users
  frequently work from phones/tablets.
