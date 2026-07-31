# Harshith Varma — Portfolio

Animated single-page portfolio for a game developer & level designer.
Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Motion.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static prerender
npm start
```

## Design direction

"Engine console at 2am" — obsidian canvas, bone-white type, molten amber accent,
monospace instrumentation labels. Reference frames rendered from
`Reference portfolio.pdf` live in [`reference-screenshots/`](reference-screenshots/).

| Token | Value | Role |
| --- | --- | --- |
| `--color-ink` | `#07070a` | Page canvas |
| `--color-ink-2` / `-3` / `-4` | `#0b0b0f` → `#16161d` | Panel elevation ladder |
| `--color-bone` | `#edeae3` | Primary type |
| `--color-bone-dim` | `#9d9a92` | Body copy |
| `--color-ash` | `#817c73` | Mono labels (4.7:1 on ink — AA) |
| `--color-ember` | `#e9c46a` | Accent, eyebrow slashes, hover states |
| `--color-signal` | `#7be0ad` | Availability status |

Type: **Bricolage Grotesque** (display) · **Manrope** (body) · **JetBrains Mono**
(labels, tags, stats). All self-hosted through `next/font` — no render-blocking
font requests, no layout shift.

## Content

Every string, project, skill, and stat comes from
[`lib/content.ts`](lib/content.ts), which mirrors [`details.md`](details.md).
Edit that one file and the whole page, the JSON-LD, and the OG image update.

## Motion

- Hero: staggered blur-burn entrance, glyph-scramble on the name, four project
  slabs on pointer-driven 3D parallax that collapse to a 2×2 grid under 640px.
- Sections: `whileInView` reveals with 24px rise + blur burn-off, once only.
- Nav: pill that condenses on scroll, `layoutId` active-section indicator driven
  by an IntersectionObserver scroll spy.
- Cards: cursor-tracked spotlight, sweep highlight, magnetic buttons.
- Stats count up on entry; skills marquee loops and pauses on hover.
- `MotionConfig reducedMotion="user"` plus a CSS `prefers-reduced-motion` block —
  the whole page goes still for users who ask for it.

## SEO

- Full Metadata API: canonical, keywords, OpenGraph, Twitter card, robots directives.
- JSON-LD `@graph` with `Person`, `WebSite`, and an `ItemList` of the five projects.
- Generated `sitemap.xml`, `robots.txt`, `icon.svg`, and a 1200×630 OG image
  (`app/opengraph-image.tsx`).
- Every route prerenders as static HTML — content is in the markup, not fetched.

Set the live domain before deploying:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Still to drop in

See [`public/README.md`](public/README.md) — `resume.pdf`, a portrait, and
project screenshots. The layout already reserves correctly-sized slots for each.
