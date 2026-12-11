# Portfolio Version 5 — Theme Guide

## Design Tokens

### Colors (Monochrome + Accent)

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#0a0a0a` | Page background |
| `--bg-elevated` | `#141414` | Cards, panels |
| `--bg-surface` | `#1c1c1c` | Secondary surfaces |
| `--text-primary` | `#f5f5f5` | Headings, primary text |
| `--text-secondary` | `#a3a3a3` | Body, captions |
| `--text-muted` | `#737373` | Meta, labels |
| `--border` | `#2a2a2a` | Dividers, card borders |
| `--accent` | `#e5e5e5` | CTAs, highlights (light) |
| `--accent-hover` | `#ffffff` | Hover states |

Optional accent variants can be introduced later (e.g. soft violet or cyan) without breaking the monochrome base.

### Typography

- **Display / Hero:** System UI stack or Inter / Geist, 700–800 weight
- **Body:** 400–500 weight, comfortable line-height (1.5–1.6)
- **Labels / Meta:** Uppercase tracking or smaller size, muted color

### Spacing Scale

Use consistent 4/8px rhythm: `4, 8, 12, 16, 24, 32, 48, 64, 96`.

### Motion

- Prefer subtle fades and soft transforms (150–300ms)
- Respect `prefers-reduced-motion`

## Folder Theme Rules

1. All visual assets live under `assets/`
2. Shared styles in `assets/css/v5-*.css`
3. Shared scripts in `assets/js/v5-*.js`
4. Each project under `showcase/<slug>/` owns its own `index.html` (+ optional README)
5. Covers go in `assets/project-covers/`
6. Device / Mac-style previews go in `assets/screenshots/`

## Accessibility

- Sufficient contrast on text and interactive elements
- Keyboard-navigable menu and forms
- Semantic HTML + ARIA where needed
- Focus visible states

## Performance

- Critical CSS inline or small base file
- Lazy-load non-critical images / previews
- Prefer SVG covers where possible
- Keep JS modules small and deferred
