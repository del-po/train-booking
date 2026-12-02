# Header Component

**Location:** `src/app/components/header/`
**Shown on:** Home, Trains, My Profile (not on login / register / forgot password pages)

## Structure

```
header.header-wrapper
├── div.header-logo
│   ├── span.logo-svg      (train icon)
│   ├── div.logo-name      ("STEP")
│   └── div.logo-suffix    ("TRAINS")
├── nav.header-nav           (desktop links: Home, Trains, My Profile)
├── button.burger          (3 lines → X; below 900px only)
└── nav.mobile-menu        (dropdown links; below 900px, when open)
```

## Colors

| Use | Value |
|---|---|
| Header background | `rgba(13, 18, 38, .95)` / `#0D1226F2` |
| Header border-bottom | `1px solid transparent` |
| Logo icon | `#C9A84C` |
| Logo name ("STEP") | `#FFFFFF` |
| Logo suffix ("TRAINS") | `#C9A84C` |
| Link – inactive | `#B8A882` |
| Link – active | `#C9A84C` |
| Active underline | `#C9A84C` |
| Burger lines | `#B8A882` |
| Close (X) lines | `#C9A84C` |
| Mobile menu background | `#0D1226` |
| Mobile menu border-bottom | `1px solid #2A3350` |
| Mobile link – active background | `#C9A84C14` |
| Mobile link – hover background (inactive) | `#B8A88214` |

## Typography

Font family (whole header):
`-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, Noto Sans, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", Segoe UI Symbol, "Noto Color Emoji"`

| Element | Size | Weight |
|---|---|---|
| Logo name | 18px | 700 |
| Logo suffix | 18px | 300 |
| Desktop links | 13px | 600 |
| Mobile links (Home, Trains) | 16px | 600 |
| Mobile "My Profile" | 13px | 600 |

## Sizes & Layout (desktop)

- Header height: **72px**
- Content area: centered, max **1200px** wide, min 24px side padding
- Logo icon: **28 × 28px**, 8px gap to text
- Nav links: 36px gap between links
- Active underline: **2px** tall, full text width (Home ≈ 37.75px), 6px below text

## Hover (desktop)

- **Logo** (icon + text together): `opacity: .85`, cursor: pointer
- **Nav links** (all): background `#C9A84C0F`, border radius 6px, padding 8px 14px
- **Inactive link** text on hover: `#F0E6C8`
- **Active link** keeps `#C9A84C` text; underline stays text-width (14px inset each side)
- Link gap: 8px (+ padding = ~36px between texts)

## Responsive (≤ 900px)

- Desktop nav hidden, burger button shown
- Side padding: 32px
- **Burger:** 3 lines, each **32 × 2px**, color `#B8A882`
- **Close (X):** same button — top and bottom lines rotate ±45°, middle line hides; color `#C9A84C`; ≈ 24px tall
- **Mobile menu:**
  - Drops down directly under the header (full width)
  - Height ≈ **227.28px** (from content: 24px padding top/bottom, 8px gap between links)
  - Links: padding 18px 16px, border radius **6px**
  - "My Profile": 13px, shifted 8px to the right
  - Clicking a link closes the menu

## TypeScript needed (`header.ts`)

- Import `RouterLink` and `RouterLinkActive` into the component's `imports`
- Property `menuOpen` (boolean, starts `false`)
- Method `toggleMenu()` – flips `menuOpen`
- Method `closeMenu()` – sets `menuOpen` to `false`
