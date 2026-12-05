# Security Policy: The Flower Club

Last reviewed: 5 December 2026
Scope: the single-file storefront (`index.html`) published at https://claude.ai/artifact/3DFUfE9wjYJwd8h6DuVBto

## Reporting a vulnerability

If you find a security problem, please email **hello@theflowerclub.co.za** with the subject line "Security report".

Include:

- What you found and where (page or hash route, for example `#checkout`)
- Steps to reproduce it
- The browser and device you used

We aim to acknowledge reports within two business days. Please give us reasonable time to fix an issue before sharing it publicly, and do not access, change or delete data that is not your own.

> Tip: once the business has a dedicated address, switch this to `security@theflowerclub.co.za`.

## Current status: what this site is today

The site is a **front-end-only demo**. There is no server, database or payment provider behind it. That shapes everything below:

- Orders, accounts and sign-in are simulated in the visitor's own browser.
- No card details are collected. The checkout page says "no payment is taken until a payment provider is connected."
- No data is sent to us. The contact form opens the visitor's email app (`mailto:`), and the newsletter box only shows a confirmation message.

**Do not treat the account system as real security.** It must be replaced with a backend before the shop takes real orders (see "Before going live").

## What is already in place

| Area | Control |
| --- | --- |
| Output escaping | A shared `esc()` helper escapes `& < > " '`. It is applied to names, emails, product search text and order item names before they are written into the page. |
| Routing | Product pages only accept `#product-<digits>`. Any other hash shows "Page not found". |
| External links | Social links use `target="_blank"` with `rel="noopener"`. |
| Passwords | Passwords are hashed with SHA-256 (Web Crypto) rather than stored in plain text, and must be 8+ characters. |
| Sensitive data | Delivery address, phone number and card details are **not** saved. Only the email, order ID, date, status, total and item list are kept for order history. |
| Cart pricing | Totals are calculated from the product catalogue, not from values stored in the cart. |
| Cookies | Only essential browser storage is used. There are no advertising or tracking cookies, and the cookie notice says so. |
| Account deletion | Visitors can delete their account and order history from the account page. |
| Error messages | Login errors do not reveal whether the email or the password was wrong. |

## Known limitations

These are accepted for the demo but are **not** safe for production.

1. **Client-side "authentication".** Sign-in state lives in `localStorage` (`flc-sess`). Anyone with browser access can edit it, so it proves nothing about identity.
2. **Weak password storage.** Hashes are unsalted SHA-256 and sit in `localStorage` (`flc-users`). Fast hashes are easy to crack. Real accounts need a slow, salted hash (Argon2id or bcrypt) on a server.
3. **No rate limiting or lockout.** Client-side code cannot stop guessing attacks.
4. **Order history is not authoritative.** Orders (`flc-orders`, `flc-last`) are stored locally and can be edited by the visitor.
5. **Password reset is not available.** "Forgot password?" tells people to email support.
6. **Social sign-in is disabled.** Google and Apple buttons are placeholders.
7. **A few unescaped fields.** Order ID, date, status and size are inserted into the page without `esc()`. They come from the visitor's own storage, so the risk is limited to self-inflicted injection, but they should be escaped anyway.
8. **No Content Security Policy.** The page has no CSP and no referrer policy of its own. Published artifacts are served inside the host's sandbox, which provides some protection, but you should not rely on it for your own domain.
9. **Third-party font request.** Google Fonts is loaded from `fonts.googleapis.com`, which sends visitors' IP addresses to Google. This conflicts with the "no third-party tracking" tone of the cookie policy unless it is disclosed or the fonts are self-hosted.
10. **Newsletter is cosmetic.** The "You're subscribed" message appears without storing or sending anything. This is misleading if left live.
11. **Marketing claims.** Copy such as "Secure checkout" and "We never store card details" should only stay once a real, PCI-compliant payment provider is connected.

## Before going live (hardening checklist)

**Accounts and sessions**
- [ ] Move registration, login and sessions to a backend
- [ ] Hash passwords with Argon2id (or bcrypt) and a unique salt
- [ ] Issue session cookies with `HttpOnly`, `Secure` and `SameSite=Lax`
- [ ] Add rate limiting and temporary lockout on login and reset endpoints
- [ ] Build password reset with single-use, expiring tokens sent by email
- [ ] Offer two-factor authentication for staff and admin accounts

**Payments and orders**
- [ ] Use a hosted payment page from a PCI-compliant provider. Never handle raw card numbers.
- [ ] Recalculate prices, discounts, delivery and totals on the server
- [ ] Verify payment webhooks with their signature
- [ ] Make order creation idempotent so a retry cannot charge twice
- [ ] Check that a user can only read their own orders

**Front-end hardening**
- [ ] Add a strict `Content-Security-Policy` (no inline scripts, allow-list only the hosts you use)
- [ ] Add `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff` and `Permissions-Policy`
- [ ] Serve over HTTPS with HSTS
- [ ] Escape every dynamic value, or build the DOM with `textContent` instead of `innerHTML`
- [ ] Self-host fonts, or disclose Google Fonts in the privacy policy
- [ ] Pin and, where possible, add Subresource Integrity (SRI) to any third-party scripts

**Forms and abuse**
- [ ] Validate all input again on the server
- [ ] Add CAPTCHA or a honeypot to the contact and newsletter forms
- [ ] Use double opt-in for the newsletter and keep a record of consent

**Operations**
- [ ] Keep secrets in environment variables, never in the page source
- [ ] Turn on dependency and secret scanning
- [ ] Log sign-ins, failed sign-ins and order changes, without logging passwords or card data
- [ ] Back up the database and test a restore
- [ ] Write a short incident response plan (who to call, who tells customers)

## Privacy and POPIA

The Flower Club serves customers in South Africa, so once real customer data is collected the Protection of Personal Information Act (POPIA) applies.

- Collect only what is needed to deliver an order
- Tell people what you collect, why, and who processes it (hosting, payment, email, courier)
- Give people a way to access, correct and delete their information
- Keep delivery and contact details only as long as needed
- Report a data breach to the Information Regulator and to affected people as soon as reasonably possible
- Keep the Privacy, Cookie, Terms and Returns pages in line with what the site actually does

This section is practical guidance, not legal advice. Have the policies reviewed by a qualified person before launch.

## Supported versions

Only the latest published version of the site receives fixes.

## Changelog

| Date | Change |
| --- | --- |
| 5 December 2026 | First security review and policy written |
