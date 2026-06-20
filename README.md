# RetailFlow Analytics

Premium portfolio SaaS dashboard for retail sales and inventory monitoring.

## Stack

- Next.js App Router
- Tailwind CSS 4
- Recharts
- Custom i18n (EN / AR)

## Pages

| Route | Description |
|-------|-------------|
| `/login` | Mock authentication |
| `/dashboard` | KPIs, charts, recent activity |
| `/table` | Product inventory table |
| `/settings` | Profile settings |

## Demo Login

- **Email:** admin@retailflow.com
- **Password:** Retail123

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login)

## Features

- Bilingual EN/AR with RTL support
- 4 KPI stat cards with trend indicators
- Revenue line chart + orders bar chart (Recharts)
- 40-product inventory table with search, sort, filter
- Mock auth + local profile storage
- Collapsible sidebar on mobile
- Premium violet/cyan SaaS theme
