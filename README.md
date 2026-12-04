# Royal Spa Academy — Production Website & Secured Control Desk

Full-stack React + Vite + Vercel Serverless platform for **Royal Spa Academy**, featuring Razorpay Live checkout (`₹199` Career E-Book), MongoDB Atlas database persistence, a custom 2FA-protected Owner Admin Panel, Meta Pixel ads tracking, SEO optimization, and Mumbai (`bom1`) edge deployment.

## Project Structure

- `api/` — Vercel Serverless Functions (Mumbai `bom1` region)
  - `config.js` — Safe public configuration (`keyId`, `adminTitle`, `adminPath`, `metaPixelId`, `sitePaused`)
  - `create-order.js` — Server-side price-enforced Razorpay Order creation (`₹199` / `ROYAL10` `₹179`)
  - `verify-payment.js` — Timing-safe HMAC-SHA256 payment verification & MongoDB update
  - `razorpay-webhook.js` — Razorpay Webhook handler (`payment.captured`, `order.paid`, `payment.failed`)
  - `admin.js` — Protected Admin API (Password + TOTP 2FA Auth, Orders, Diagnostics, Meta Pixel Settings)
  - `bookings.js` — Admin-protected order records endpoint (`401` if unauthenticated)
  - `_lib/` — Shared security headers/CORS, MongoDB driver cache, and RFC 6238 2FA/session helpers
- `src/` — React + Tailwind CSS Frontend (`ControlDeskPage.jsx`, `BookingModal.jsx`, `utils/metaPixel.js`, etc.)
- `public/` — Custom Brand Logo (`images/royal-spa-logo.png`), `robots.txt`, `sitemap.xml`
- `.env.example` — Complete environment variable template (keep your real `.env` private!)

## Environment Variables Setup (`.env` / Vercel)

Copy `.env.example` to `.env` for local development, or add the variables inside **Vercel → Project → Settings → Environment Variables**:

1. **Razorpay Keys:** `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
2. **Database:** `MONGODB_URI`, `MONGODB_DB_NAME`
3. **Admin & 2FA:** `ADMIN_PANEL_TITLE`, `ADMIN_PANEL_PATH`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `ADMIN_TOTP_SECRET`
4. **Controls:** `META_PIXEL_ID` (optional; also configurable inside Admin Panel UI), `SITE_PAUSED=false`, `ALLOWED_ORIGINS`

## Enabling 2-Factor Authentication (2FA)

1. Open your custom Admin route (default: `/rsa-control-desk`).
2. Sign in with `ADMIN_USERNAME` and `ADMIN_PASSWORD`.
3. Open **2FA Security Setup** tab → click **Generate 2FA QR Code & Secret**.
4. Scan the QR code with **Google Authenticator** or **Authy**, verify the 6-digit code, and save the secret into `ADMIN_TOTP_SECRET` in Vercel Environment Variables → **Redeploy**.

## Configuring Meta Pixel Inside Admin Panel

1. Log in to `/rsa-control-desk` → open **Meta Pixel & Tracking** tab.
2. Enter your **Meta Pixel ID** (15–16 digits), customize heading/label if needed, check **Enable Meta Pixel Tracking**, and click **Save**.
3. `PageView`, `InitiateCheckout`, and verified `Purchase` (`₹199 INR`) events fire automatically.

## Razorpay Webhook Setup

- In **Razorpay Dashboard → Settings → Webhooks → + Add New Webhook**:
  - **Webhook URL:** `https://royal-spa-academy.vercel.app/api/razorpay-webhook`
  - **Secret:** Any strong string (save same value as `RAZORPAY_WEBHOOK_SECRET` in Vercel)
  - **Active Events:** `payment.captured`, `order.paid`, `payment.failed`

## Custom Domain DNS Setup (Vercel)

1. Purchase domain on GoDaddy / Hostinger / Namecheap.
2. In **Vercel → Settings → Domains → Add Domain**, enter your domain.
3. Add DNS records at your registrar:
   - `A` record: `@` → `76.76.21.21`
   - `CNAME` record: `www` → `cname.vercel-dns.com`
4. Add `https://yourdomain.com` to `ALLOWED_ORIGINS` in Vercel Environment Variables.
