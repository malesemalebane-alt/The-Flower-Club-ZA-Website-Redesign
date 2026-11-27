# BRAND: E-commerce Wireframes

Clickable, low-fidelity wireframes for a clothing brand that sells **T-shirts, cardigans, hoodies and crop tops**. Built as a single self-contained HTML file with desktop and mobile layouts, light and dark themes, and linked pages.

- **Live page:** https://claude.ai/artifact/DgRPVJyFSkgCH2LiUejRDq
- **File:** `clothing-brand-wireframes.html` (no build step, no dependencies beyond the Inter web font, which falls back to Helvetica/Arial)
- **Status:** Wireframes only. Copy, prices ("R 000") and images are placeholders, and nothing is connected to a real store, payment provider or database.

## Screens

| # | Screen | Route | Purpose |
|---|--------|-------|---------|
| 01 | Homepage | `#home` | Brand intro, shop-by-type tiles, featured collections, interactive lookbook, shop by mood |
| 02 | Shop | `#shop` | All clothing with search, filters, sorting, wishlist hearts and stock badges |
| 03 | Categories | `#categories` | Browse by type: T-shirts, Cardigans, Hoodies, Crop tops |
| 04 | Product details | `#product` | Gallery, colour and size selection, stock level, size guide, size assistant, complete the look |
| 05 | Shopping cart | `#cart` | Line items, quantity, move to wishlist, promo code, order summary |
| 06 | Checkout | `#checkout` | Contact, delivery, payment fields, order summary |
| 07 | Order confirmation | `#confirm` | Confirmation, order tracking timeline, guest-to-account prompt |
| 08 | About us | `#about` | Brand story and values |
| 09 | Contact | `#contact` | Enquiry form, support details, FAQ, quick order tracking |
| 10 | Account | `#account` | Sign in, create account, order history, tracking, wishlist |

Extras: full-screen menu overlay, size guide modal and a search panel.

## How to use it

1. Open the page (or open the `.html` file in any modern browser).
2. Use the **tabs** at the top to jump between screens, or navigate with the site's own nav, buttons and links.
3. Use **Desktop / Mobile** in the top bar to switch layout width. On a phone the mobile layout applies automatically.
4. Use the **sun/moon button** to toggle dark mode.

## Features covered

- Product search (panel with quick-search chips)
- Size and colour selection, stock availability, size guide, size assistant
- Filtering and sorting, filtered by product type
- Wishlist (hearts persist across screens, with a live count in the nav)
- Shopping cart, checkout with payment provider placeholder fields, order tracking
- Customer registration and sign in
- Newsletter subscription (footer)
- Mobile navigation (menu overlay)
- Interactive lookbook, shop by mood, outfit builder ("Complete the look") and visual product discovery as sections within pages

## Design system

**Layout:** minimalist e-commerce, 12-column grid with asymmetrical image layouts, oversized headlines, large photography placeholders.
**Typography:** Inter (Helvetica/Arial fallback).
**Style:** glassmorphism, with frosted translucent panels, background blur and 20px corners, over soft colour glows.
**Icons:** inline SVG line icons (search, heart, account, bag, truck, returns, ruler, lock, and so on).

### Colour palette (60 / 30 / 10)

| Role | Light mode | Dark mode |
|------|-----------|-----------|
| 60% background | Warm Ivory `#F5F3EC` | Deep Forest Black `#101813` |
| 30% navigation, text, cards, footer, secondary sections | Forest Green `#30483A` | Forest Green `#30483A` |
| 10% accent: buttons, icons, sale labels, active states | Muted Gold `#C69B50` | Muted Gold `#C69B50` |

## Behaviour notes

- Routing uses URL hashes (`#shop`, `#cart`, and so on), so screens can be linked to directly and the back button works.
- Picking T-shirts, Cardigans, Hoodies or Crop tops (nav, menu, footer, category panels, search chips) opens the shop filtered to that type.
- Any product card opens the product page. Add to bag goes to the cart, Checkout goes to checkout, Pay now goes to confirmation.
- Hotspots, the size assistant, the payment fields and sign in are visual placeholders only.

## Editing the file

Everything is in one HTML file.

| To change | Look for |
|-----------|----------|
| Colours (light/dark) | `:root{...}` and `:root[data-theme=dark]{...}` CSS variables |
| Product range and names | the `PR` array and `CATS` array in the script |
| Product badges (Sale, New, Low stock) | the `BG` object |
| Screen content | the `D` object (one entry per screen) |
| Glass effect | `--glass`, `--gb`, `--r` (corner radius) variables |
| Icons | the `IC` object |

## Known limitations

- Men's and women's sections were replaced by the four product types, so there are no gendered pages.
- Pages were checked in code but not exhaustively tested across all browsers and device sizes. Expect some visual tweaks.
- Between 700px and 1000px wide, the nav hides its text links and relies on the Menu button.
- The Figma version was not completed. An empty Figma file was created (`Clothing Brand – E-commerce Wireframes`), but the Figma connection hit its plan limit before any frames were drawn.

## Next steps

- Choose a final visual direction (Editorial Luxury, Streetwear/Brutalist or Contemporary Minimalism) and replace the grey image placeholders with photography.
- Recreate the screens in Figma once tool access is available, or import them from the HTML.
- Replace the placeholder brand name, prices and copy.
