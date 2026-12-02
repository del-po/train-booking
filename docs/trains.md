# Trains Page

**Location:** `src/app/pages/trains/`
**Route:** `/trains`
**Uses:** Header, Footer, Product Card

## Structure

```
app-header
div.trains-wrapper
├── div.upper-text
│   ├── p.upper-tag          ("EXPLORE")
│   ├── h1.upper-title       ("Train Routes")
│   └── p.upper-subtitle
└── div.main
    ├── div.filter
    │   ├── div.search.filter-card
    │   │   ├── p.filter-title          ("SEARCH")
    │   │   ├── div.filter-group        (label TRAIN NUMBER + input)
    │   │   └── button.search-btn
    │   └── div.apply-filter.filter-card
    │       ├── p.filter-title          ("FILTER BY ROUTE")
    │       ├── div.filter-group        (label FROM + select)
    │       ├── div.filter-group        (label TO + select)
    │       ├── button.apply-filter-btn
    │       └── button.clear-btn
    └── div.train-cards
        ├── p.card-counter   ("5 trains found")
        └── div.cards        (app-product-card × N)
app-footer
```

## Upper text

| Element | Details |
|---|---|
| Tag | 11px, `#C9A84C` |
| Title | 32px, `#8A7F65` |
| Subtitle | 15px, `#8A7F65` |
| Divider | `1px solid #1E2840` under the block |

## Layout

- Max width 1200px, centered
- Filters column: 280px; cards column: rest; 32px gap

## Filter cards

| Element | Details |
|---|---|
| Card | 280px wide (Search ≈ 280 × 240, Filter ≈ 280 × 377), background `#131929`, border `1px solid #1E2840`, radius 16px, padding 32px |
| Card title | 13px, `#B8A882` |
| Labels | 11px, `#B8A882` |
| Input / selects | 214 × 44px, background `#111827`, padding 0 16px, radius 8px |
| Input / select hover | border `#C9A84C` |
| Buttons | 214 × 44px, background `#C9A84C` |
| Button hover | background `#D4B568`, shadow `0 6px 20px rgba(201,168,76,.45)`, `translateY(-1px)` |
| Clear | Transparent, `#B8A882` |

### Select options

The open dropdown list is drawn by the browser/OS, so it can't be fully styled with CSS. `color-scheme: dark` + option background/color make it dark to match the site.

## Cards area

- Counter: 13px, `#8A7F65`
- Grid: 3 cards per row, 16px gap (card ≈ 346 × 320)

## Responsive

| Width | Change |
|---|---|
| ≤ 1247px | 2 cards per row (≈ 427 × 320) |
| ≤ 951px | 1 card per row (≈ 575 × 320) |
| ≤ 768px | Filters stack on top (full width), 2 cards per row |
| ≤ 639px | 1 card per row |

## TypeScript needed (`trains.ts`)

- Import Header, Footer, ProductCard into `imports`
- Later (after API): train list, search, route filter, clear, counter
