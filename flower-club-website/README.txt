The Flower Club website

Open index.html in a browser. Keep all files and the assets folder together.

Pages: index, shop, collections, product-*.html (6), about, contact, cart, checkout,
confirmation, login, register, account, orders, wishlist, privacy, terms, returns,
shipping, cookies, 404.

Shared files: styles.css (all styling) and site.js (cart, wishlist, accounts, forms, hero).

Replace before launch: hero and product photos (colour blocks right now), the company
details placeholder in the footer and terms page, and delivery times in shipping.html.
Accounts, orders and the cart are saved in the visitor's browser only. A real shop needs a
backend, database, payment provider and the /admin dashboard.

Admin dashboard (admin/ folder)
Open admin/login.html. On first use you create the owner account. Pages: index (dashboard),
products, product-edit, orders, order, customers, customer, inventory, content, discounts,
reports, settings. Roles: owner, manager, staff.
Orders and accounts made on the storefront appear in the admin. Content saved in admin/content.html
(hero, banner text, about, footer, featured products) changes the storefront home page.
Everything is saved in the browser for now. Before launch connect a database and server-side login
(for example Supabase), and a payment provider that supports ZAR.
