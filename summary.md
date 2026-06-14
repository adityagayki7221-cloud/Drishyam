## Goal & Constraints
Premium dark-themed signage company website with admin panel. Do not break existing structure, admin (PHP/JSON), JS selectors, or responsiveness.

## Changes in this session (v=39)

### About Section — Cleaned
- Removed `.about-image-caption` (Hindi text "प्रणाम — Indian Hospitality") from HTML
- Removed orphaned `.about-image-caption` CSS rules (3 declarations)

### Services Section — Striped to minimal
- **Removed from every card**: `.sc-number` (01-08), `.sc-icon-wrap` + `.sc-icon` + `.sc-icon-glow` (circular icon + ring), `.sc-tag` (category label), `.sc-line` (bottom accent line), `data-index` attribute
- **Kept only**: `h3` (title) + `p` (description), `data-delay` for stagger
- **CSS simplified**: no `::before` gradient overlay, no icon/line/number/tag styles. Just white card, border, subtle shadow, `-2px` lift on hover. Padding tightened to `1.25rem 1.35rem`.
- **Touch-hover stripped**: only border/shadow/transform remain on `.touch-hover.service-card`

### Gallery — Refined
- Overlay gradient softened (`.95/.55` from `.97/.6`)
- Accent line: `20px` → `36px` on hover (was `24px` → `40px`)
- Icon size: `1.35rem` (was `1.5rem`), no rotation on hover, scale `1.15` (was `1.2`)
- Title/description spacing tightened slightly
- Touch-hover synced to match

### Cleanup
- All old `.sc-icon`, `.sc-number`, `.sc-tag`, `.sc-line`, `.sc-icon-wrap`, `.sc-icon-glow`, `.sc-body` references removed from CSS and HTML
- `v=38` → `v=39`
