# Home Page

**Location:** `src/app/pages/home/`
**Route:** `/`
**Uses:** Header, Footer

## Structure

```
app-header
main.home
├── section.hero
│   ├── div.hero-tag            ("STEP TRAINS")
│   ├── h1.hero-title           ("Travel Smarter, Journey Farther")
│   ├── p.hero-subtitle
│   └── div.hero-search
│       ├── div.search-from     (label FROM + input)
│       ├── div.search-arrow    (arrow svg)
│       ├── div.search-to       (label TO + input)
│       └── button.search-btn   (search svg + "Search")
├── section.hero-cards
│   ├── div.hero-card.multiple-classes
│   ├── div.hero-card.flexible-dates
│   ├── div.hero-card.choose-your-seat
│   └── div.hero-card.instant-confirmation
│       (each: div.hero-card-svg, h3.hero-card-title, p.hero-card-text)
└── section.hero-booking
    ├── h2.hero-booking-title
    ├── p.hero-booking-text
    └── div.hero-booking-buttons
        ├── button.hero-booking-trains  ("Browse Trains" → /trains)
        └── button.hero-my-booking      ("My Bookings" → /profile)
app-footer
```

## Background

- Color: `#0D1226`
- Dot pattern: `radial-gradient(circle, rgba(201, 168, 76, .04) 1px, transparent 1px)`, 24px grid

## Hero

| Element | Details |
|---|---|
| Section | Full screen height minus header (100vh − 72px), content centered |
| Tag | 11px, `#C9A84C`, padding 4px 16px, margin 0 0 24px, border `1px solid rgba(201,168,76,.2)`, radius 9999px (≈ 135 × 27px) |
| Title | 72px, weight 900, `#F0E6C8`, margin 0 0 24px |
| Subtitle | 16px, `#B8A882`, margin-bottom 48px |

## Search box

| Element | Details |
|---|---|
| Box | ≈ 583 × 79px, background `#131929`, border `1px solid #2A3350`, radius 16px, padding 12px, shadow |
| FROM / TO labels | 11px, `#8A7F65` |
| Inputs | Text `#F0E6C8`, no background or border |
| Arrow | 20 × 20px, `#8A7F65` |
| Button | ≈ 129 × 52px, background `#C9A84C`, radius 12px, text 13px `#0A0E1A`, icon 18 × 18px |
| Button shadow | Default `0 4px 12px rgba(201,168,76,.3)`; hover `0 6px 20px rgba(201,168,76,.45)` |

## Cards

| Element | Details |
|---|---|
| Card | ≈ 237 × 254px, background `#131929`, padding 32px, radius 16px |
| Icon | 24 × 24px, `#C9A84C` |
| Icon background | 48 × 48px, `#C9A84C14`, radius 8px |
| Title | 16px, `#F0E6C8` |
| Text | 13px, `#8A7F65` |
| Grid | 4 columns, 24px gap, max 1200px wide |

## Booking block

| Element | Details |
|---|---|
| Block | ≈ 1020 × 345px, background `#131929`, border `1px solid #2A3350`, radius 24px, centered text |
| Title | 32px, `#F0E6C8` |
| Text | 16px, `#B8A882` |
| Buttons | ≈ 157 × 52px, 15px text |
| Browse Trains | Background `#C9A84C`, text `#0A0E1A` |
| My Bookings | Transparent, text `#B8A882`, border `#2A3350` |

## Hover

- **Search button:** shadow → `0 6px 20px rgba(201,168,76,.45)`
- **Browse Trains:** shadow `0 4px 12px rgba(201,168,76,.3)`, text `#40A9FF`; transition `.3s cubic-bezier(.4, 0, .2, 1)`
- **My Bookings:** border → `#C9A84C`

## Responsive

| Width | Change |
|---|---|
| ≤ 1024px | Cards 2 × 2 |
| ≤ 768px | Search fields stacked vertically, arrow hidden, button full width; title 48px |
| ≤ 640px | Cards in 1 column |
| ≤ 457px | Booking buttons stacked vertically |

## TypeScript needed (`home.ts`)

- Import `RouterLink` (for the two booking buttons), alongside Header and Footer
- Later: search inputs + button will connect to the trains search
