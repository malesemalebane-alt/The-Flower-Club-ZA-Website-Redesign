# BRAND: E-commerce Wireframes (multi-page site)

Clickable wireframes for a clothing brand that sells **T-shirts, cardigans, hoodies and crop tops**. Ten separate HTML pages share one modular stylesheet and a set of small scripts. Plain HTML, CSS and JavaScript: no build step, no frameworks, and it runs straight from the folder (no server needed).

## Project structure

```
.
├── index.html                 Homepage
├── shop.html                  Shop (filters by ?type= and ?q=)
├── categories.html            Browse by product type
├── product.html               Product details
├── cart.html                  Shopping cart
├── checkout.html              Checkout
├── order-confirmation.html    Order confirmation
├── about.html                 About us
├── contact.html               Contact
├── account.html               Sign in / register / order history
│
├── images/                    Your photography (hero.jpg goes here)
│
├── css/
│   ├── main.css               Entry point: imports everything below, in order
│   ├── base/
│   │   ├── tokens.css         Colours, corner radius, glass variables (light theme)
│   │   ├── reset.css          Reset + element defaults
│   │   └── typography.css     Type scale
│   ├── layout/
│   │   ├── page.css           Full-width page column + background glows
│   │   └── grid.css           12-column grid, sections, .col-1 to .col-12
│   ├── components/
│   │   ├── nav.css            Announcement bar, floating nav, count badges
│   │   ├── buttons.css        Buttons and chips
│   │   ├── forms.css          Inputs, selects, newsletter row
│   │   ├── cards.css          Image placeholders, product cards, badges, hearts
│   │   ├── footer.css         Footer and oversized wordmark
│   │   ├── blocks.css         Panels, summary, list rows, timeline, table, details
│   │   ├── glass.css          Shared frosted-glass surface (20px corners)
│   │   ├── states.css         Hover / selected / active (gold accents)
│   │   └── overlays.css       Menu overlay, size-guide modal, search panel, theme toggle
│   ├── pages/
│   │   └── home.css           Hero and lookbook hotspots
│   ├── themes/
│   │   └── dark.css           Dark theme (Deep Forest Black / Forest Green / Gold)
│   └── responsive.css         Container-query breakpoints (tablet and mobile)
│
├── js/                        Plain scripts, loaded in this order by every page
│   ├── utils.js               $ / $$, safe localStorage, icons, current page and ?type=
│   ├── overlays.js            Menu, size guide, search panel (defines ovx())
│   ├── theme.js               Light / dark toggle, remembered
│   ├── wishlist.js            Hearts, wishlist counts, saved in localStorage
│   ├── nav.js                 Highlights the current nav link
│   ├── shop.js                Shop filtering by ?type= and ?q=, in-stock toggle
│   ├── product.js             Size and colour selection, size assistant
│   └── main.js                Clickable cards/panels, newsletter and contact feedback, hotspots
│
└── README.md
```

## Run it

Open `index.html` in a browser. To serve it locally instead, run `python3 -m http.server` in this folder and open http://localhost:8000. To publish it, upload the folder to any static host.

## How the pages link together

- Every nav, footer, menu and button link is a normal link between the `.html` files.
- Product type links use a query string: `shop.html?type=Hoodies` (also `T-shirts`, `Cardigans`, `Crop tops`). `shop.html?q=tee` filters by search text.
- Product cards and category panels are clickable (`data-href`) and open the product page or the filtered shop.
- Flow: Shop, then Product, then Add to bag (Cart), then Checkout, then Pay now (Order confirmation), then Track order (Account).

## Features

- Product search panel, filtering by type, in-stock toggle, wishlist, shopping cart
- Size and colour selection, stock availability, size guide modal, size assistant
- Checkout with payment-provider placeholder fields, order tracking timelines
- Sign in and create account layouts, order history
- Newsletter subscription (footer), full-screen menu, mobile navigation
- Interactive lookbook, shop by mood, "Complete the look" (outfit builder), visual product discovery as page sections
- Dark mode (button at the bottom right), remembered between pages

State saved in the browser (`localStorage`): wishlist items and the chosen theme.

## Design system

Minimalist e-commerce, 12-column grid, asymmetrical image layouts, oversized headlines, Inter (Helvetica/Arial fallback), glassmorphism with 20px corners, inline SVG icons.

| Role | Light mode | Dark mode |
|------|-----------|-----------|
| 60% background | Warm Ivory `#F5F3EC` | Deep Forest Black `#101813` |
| 30% navigation, text, cards, footer, secondary sections | Forest Green `#30483A` | Forest Green `#30483A` |
| 10% accent: buttons, icons, sale labels, active states | Muted Gold `#C69B50` | Muted Gold `#C69B50` |

## Where to change things

| To change | Edit |
|-----------|------|
| Colours (light) | `css/base/tokens.css` |
| Colours (dark) | `css/themes/dark.css` |
| Glass strength and corner radius | `--glass`, `--gb`, `--r` in `css/base/tokens.css`; surface list in `css/components/glass.css` |
| A component's look | Its file in `css/components/` |
| Mobile and tablet layout | `css/responsive.css` |
| Hero image | Put `hero.jpg` in `images/` (path set in `index.html`; height in `css/pages/home.css`) |
| Page content | The matching `.html` file |
| Nav, footer, menu overlay | Repeated in every page: search for `class="nv"`, `class="ft"`, `id="ov"` and edit each file |
| Product list | The cards in `shop.html` (each has `data-type` and `data-name`) |
| Behaviour | The matching file in `js/` |

Stylesheet load order matters: `glass.css` comes after the components it restyles, `states.css` after glass, `dark.css` after everything it overrides, `responsive.css` last. `main.css` lists them in that order.

Classes `.tile`, `.wc` and `.dd` have no CSS on purpose; they are hooks used by `js/shop.js` and `js/wishlist.js`.

## Known limitations

- All copy, prices ("R 000") and images are placeholders. Nothing connects to a real store, payment provider or database.
- Sort and price filters in the shop are visual only. Sign in, the size assistant, promo codes and lookbook hotspots are placeholders.
- The nav and footer are copied into each page, so a change to them means editing all ten files.
- `main.css` uses `@import`, which is fine for a small site but is one request per file; bundle the CSS for production.
- Between 700px and 1000px wide, the nav hides its text links and relies on the Menu button.
- Checked in code (links, IDs, scripts, CSS structure) but not exhaustively tested across browsers and devices.
