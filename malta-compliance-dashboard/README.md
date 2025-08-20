# Malta Compliance Dashboard (Starter)

This is a **starter** for your Malta compliance platform:
- **Shopify**: use as the front door for subscriptions (webhooks stubbed here).
- **Next.js App Router** + TypeScript.
- **Protected Dashboard** with *mock* auth & subscription checks.

> ⚠️ This project contains placeholders. Wire it to real systems (Shopify, DB, email) before production.

## Quick start
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Pages
- `/` – Landing page
- `/pricing` – Pricing plan
- `/dashboard` – Protected (requires "Sign in" and active subscription in demo)
- `/legal/privacy` – Privacy Policy
- `/legal/terms` – Terms of Service

## Mock auth & subscription
- Click **Sign in** (sets a demo cookie `session=demo`).
- Toggle subscription in **/api/demo/toggle-subscription** (just for local testing).
- In production, replace:
  - `/app/api/session/route.ts` – with real auth (magic link / OAuth / eID).
  - `/app/api/subscription/route.ts` – check user’s active plan via Shopify or your billing.
  - `/app/api/shopify/webhook/route.ts` – verify HMAC and upsert subscription status.

## Where to plug real logic
- **Database**: connect Prisma/Drizzle to Postgres (see schema we drafted).
- **Email**: add transactional provider (create reminder templates).
- **Shopify**: create product + subscriptions, enable webhooks, verify HMAC here.

## Security todos
- Real auth (passwordless), CSRF where needed, strict cookies.
- Input validation on all endpoints, rate limiting, logging.
- GDPR pages & DPIA.

## License
MIT (please review before commercial use).
