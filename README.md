# Asrar Altahi Almomaiz Restaurant POS

A full-stack Point of Sale (POS) system built for a restaurant in Saudi Arabia. Prices are in Saudi Riyal (SAR) with 15% VAT included, and receipts follow ZATCA Phase 1 requirements (bilingual with TLV/Base64 QR code).

**Powered by I-SOLUTIONS**

## Features

- **Billing** — cart, discounts, payment methods, 80mm thermal receipt printing
- **Token numbering system** — auto-incrementing daily tokens (T-001) with Asia/Riyadh midnight reset and printable 80mm token slips
- **Menu editor** — categories and items with bilingual (English/Arabic) names
- **Raw materials inventory** — track ingredients, stock levels, and low-stock alerts
- **Order history & sales summary** — daily/period reporting with top-selling items
- **VAT reports** — ZATCA-formatted bilingual reports with charts
- **User roles** — admin (full access) and cashier (billing only)
- **Bilingual UI** — full English/Arabic support with automatic RTL layout
- **Offline-friendly** — works from localStorage and syncs to the server in the background
- **Daily backups** — automatic daily JSON backups of all orders

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS v4 (single-page app)
- **Backend:** Express 5 (Node.js 24, TypeScript)
- **Database:** PostgreSQL with Drizzle ORM
- **Validation:** Zod
- **Auth:** Replit Auth (OpenID Connect) + in-app admin/cashier login
- **Monorepo:** pnpm workspaces

## Project Structure

```
artifacts/pos/          # React POS frontend
artifacts/api-server/   # Express REST API
lib/db/                 # Drizzle database schema
lib/api-spec/           # OpenAPI spec + generated client hooks
```

## Getting Started

```bash
pnpm install
pnpm --filter @workspace/db run push        # push database schema
pnpm --filter @workspace/api-server run dev # start the API server
pnpm --filter @workspace/pos run dev        # start the frontend
```

Requires Node.js 24, pnpm, and a PostgreSQL database (`DATABASE_URL` environment variable).

## VAT Model

Prices are VAT-inclusive:

```
gross    = Σ(price × qty)
total    = gross − discount
subtotal = total ÷ 1.15
vat      = total − subtotal
```

---

Built on [Replit](https://replit.com).
