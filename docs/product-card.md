# Product Card Component

**Location:** `src/app/components/product-card/`
**Used on:** Trains page (one card per train, rendered with `@for`)

## Structure

```
div.product-card
├── div.card-img            (img)
├── div.card-body
│   ├── div.card-header
│   │   ├── p.card-id       ("#101")
│   │   └── p.card-coaches  ("3 coaches" badge)
│   ├── p.card-title        ("Tbilisi Express")
│   └── div.card-sits
│       ├── span.sits-svg   (people icon)
│       └── p.sits-text     ("60 seats")
└── div.card-arrow          (arrow icon, bottom right)
```

## Card

| Property | Value |
|---|---|
| Size | ≈ 346 × 320px (width from the page grid) |
| Background | `#131929` |
| Border | `1px solid #1E2840` |
| Border radius | 16px |

## Elements

| Element | Details |
|---|---|
| Image | ≈ 340 × 160px, height 160px, fills width, `object-fit: cover` |
| ID | 11px, `#8A7F65` |
| Coaches badge | 11px, `#C9A84C`, background `#C9A84C1A`, ≈ 67 × 21px, radius 9999px |
| Title | 16px, `#F0E6C8` |
| Seats icon | 14 × 14px, `#8A7F65` |
| Seats text | 11px, `#8A7F65` |
| Arrow | 16 × 16px, bottom right |

## Hover

- Transition: `.3s cubic-bezier(.4, 0, .2, 1)`
- Card: border `#1E2840`, moves up 2px
- Arrow: turns `#C9A84C`, moves 3px right

## Data (after API)

The card will receive one train from the Trains page via an **input** and show: image, number, coaches count, name, seats count.
