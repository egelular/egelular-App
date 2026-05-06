# 📊 Financial KPI Dashboard

A ServiceNow scoped application that provides a real-time financial dashboard for tracking key performance indicators, revenue trends, budget utilization, and project performance — all powered by live data from custom ServiceNow tables via a Scripted REST API.

---

## ✨ Features

- **KPI Cards** — At-a-glance metrics for total revenue, profit, active projects, and profit margin
- **Revenue Overview Chart** — Monthly bar chart visualizing revenue, expenses, and profit trends
- **Budget vs Actual Chart** — Per-project comparison of budgeted amounts vs actual spend
- **Project Details Table** — Tabular breakdown with status badges, margins, and financial details
- **Real-time Data** — All visualizations powered by a custom REST API querying live ServiceNow tables
- **Responsive Layout** — Clean, modern UI built with React and ServiceNow design tokens

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────┐
│                      UI Page (React)                       │
│  ┌─────────┐ ┌──────────────┐ ┌───────────┐ ┌─────────┐ │
│  │KPI Cards│ │Revenue Chart │ │Budget Chart│ │ Table   │ │
│  └────┬────┘ └──────┬───────┘ └─────┬─────┘ └────┬────┘ │
│       └──────────────┴───────────────┴─────────────┘      │
│                          │                                 │
│               DashboardService.ts                          │
│                  (fetch client)                             │
└──────────────────────────┬───────────────────────────────┘
                           │ GET /api/x_snc_financial_kp/
                           │      financial_dashboard/data
┌──────────────────────────┴───────────────────────────────┐
│              Scripted REST API (Server)                    │
│                 dashboardHandler.js                        │
│      ┌────────────────────────────────────┐               │
│      │  Aggregates KPIs, chart data,      │               │
│      │  and project details               │               │
│      └──────────┬─────────────┬───────────┘               │
└─────────────────┼─────────────┼───────────────────────────┘
                  │             │
    ┌─────────────┴──┐   ┌─────┴──────────────────┐
    │  Project Table │   │  Monthly Revenue Table  │
    │  (5 records)   │   │  (6 records)            │
    └────────────────┘   └─────────────────────────┘
```

---

## 📁 Project Structure

```
src/
├── client/                      # React frontend
│   ├── app.tsx                  # Root component (data fetching & layout)
│   ├── app.css                  # Global dashboard styles
│   ├── index.html               # HTML entry point
│   ├── main.tsx                 # React DOM mount
│   ├── components/
│   │   ├── KpiCards.tsx         # KPI metric cards
│   │   ├── RevenueChart.tsx     # Monthly revenue bar chart
│   │   ├── BudgetChart.tsx      # Budget vs actual bar chart
│   │   └── ProjectTable.tsx     # Project details table
│   ├── services/
│   │   └── DashboardService.ts  # REST API client
│   └── utils/
│       └── fields.ts            # Field utilities
├── fluent/                      # ServiceNow Fluent DSL metadata
│   ├── tables.now.ts            # Table definitions
│   ├── seed-data.now.ts         # Demo data records
│   ├── rest-api.now.ts          # Scripted REST API definition
│   ├── navigation.now.ts        # App menu & modules
│   └── ui-pages/
│       └── dashboard.now.ts     # UI Page registration
└── server/                      # Server-side scripts
    └── dashboardHandler.js      # REST API handler logic
```

---

## 📋 Data Model

### `x_snc_financial_kp_project`

| Column   | Type    | Description                              |
|----------|---------|------------------------------------------|
| name     | String  | Project name                             |
| budget   | Decimal | Total budget allocated                   |
| spent    | Decimal | Amount spent to date                     |
| revenue  | Decimal | Revenue generated                        |
| status   | Choice  | `in_progress` / `completed` / `on_hold`  |

### `x_snc_financial_kp_monthly_revenue`

| Column     | Type    | Description                    |
|------------|---------|--------------------------------|
| month_name | String  | Month abbreviation (e.g. Jan)  |
| year       | Integer | Calendar year                  |
| revenue    | Decimal | Monthly revenue                |
| expenses   | Decimal | Monthly expenses               |
| profit     | Decimal | Monthly profit                 |
| sort_order | Integer | Display order                  |

---

## 🔌 REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/x_snc_financial_kp/financial_dashboard/data` | Returns aggregated dashboard data |

### Response Shape

```json
{
  "result": {
    "kpis": {
      "totalRevenue": 665000,
      "totalProfit": 200000,
      "activeProjects": 3,
      "profitMargin": 30.1
    },
    "monthlyRevenue": [
      { "month": "Jan", "revenue": 45000, "expenses": 30000, "profit": 15000 }
    ],
    "projects": [
      { "name": "Website Redesign", "budget": 75000, "spent": 45000, "revenue": 82000, "margin": 45.1, "status": "in_progress" }
    ]
  }
}
```

---

## 🚀 Getting Started

### Prerequisites

- ServiceNow instance (Vancouver+)
- [Now CLI / Now SDK](https://developer.servicenow.com/) v4.6.0+
- Node.js 18+

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd financial-kpi-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the application**
   ```bash
   npm run build
   ```

4. **Deploy to your instance**
   ```bash
   npm run deploy
   ```

5. **Access the dashboard**
   Navigate to `x_snc_financial_kp_dashboard.do` on your instance, or find it under **Financial KPI Dashboard > Dashboard** in the Application Navigator.

---

## 🛠️ Development

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Build | `npm run build` | Compiles Fluent metadata and bundles React UI |
| Deploy | `npm run deploy` | Installs the app to the connected instance |
| Transform | `npm run transform` | Converts XML metadata to Fluent format |
| Types | `npm run types` | Generates type definitions from dependencies |

### Adding New Data

To add a new project or revenue record, either:
- Insert records directly into the tables via the ServiceNow UI
- Add new `Record()` entries to `src/fluent/seed-data.now.ts` and redeploy

The dashboard will automatically reflect any new data on the next page load.

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18.2, TypeScript, CSS3 |
| Backend | ServiceNow Scripted REST API, GlideRecord |
| Metadata | Now SDK Fluent DSL (TypeScript) |
| Platform | ServiceNow (scoped app) |

---

## 📄 License

UNLICENSED — Internal use only.

---

## 🤝 Contributing

1. Create a feature branch from `main`
2. Make your changes in `src/`
3. Run `npm run build` to validate
4. Submit a pull request with a clear description of changes

---

## 📬 Support

For issues or questions, open a GitHub issue or contact the application maintainer.
