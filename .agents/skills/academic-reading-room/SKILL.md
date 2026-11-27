---
name: academic-reading-room
description: Design and refine pages, publication listings, and reading surfaces in Tianshan Zhang’s academic website using its cream and burnt sienna palette.
---

# Academic reading room

Start from the nearest existing page. Use the repository’s DESIGN.md for spacing and hierarchy and DESIGN.claude.md for its editorial warmth. Apply the site-specific choices in AGENTS.md when translating either reference into components.

- Set the page on cream `bg-paper` with `text-ink`. Reserve the burnt sienna `coral` token for the primary action, current navigation mark, and fine link or focus details. Author lists use muted ink, dates use faint ink, and section boundaries use a single hairline.
- Pair the light neutrals with their `dark:` counterparts. The accent switches to light copper through `--accent`. For canvas or chart colors, read the same values from `src/lib/palette.ts` and the existing ThemeProvider.
- Use Source Serif 4 at regular weight for headings and Inter for controls. Use the existing `.link-title` underline on linked titles. Keep bilingual type at normal tracking and give long paper titles room to wrap on narrow screens.
- Compose index sections with Section and its left-hand heading column. Keep articles in the narrower reading measure. Let research media retain its own colors against the quiet page.
- Add publications through `_papers/` so the homepage and Publications share their order and metadata. Follow the paper media convention in AGENTS.md. Use a neutral HF Papers link when a daily ranking is unavailable.
- Preview the affected surface in light and dark modes at desktop and phone widths. Check small metadata, keyboard focus, wrapped titles, and media cropping.
