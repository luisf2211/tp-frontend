# Billing Validator — Frontend

A production-ready **Next.js 14** web application that provides an AI-powered billing audit interface. Upload three CSV files, run validation against the backend API, and review detailed results with AI-generated explanations and fix suggestions.

---

## Prerequisites

- Node.js 18 or later
- The billing validation backend running on `http://localhost:8080`

---

## Setup & Run

```bash
cd billing-frontend
npm install
npm run dev
```

The app will be available at **http://localhost:3000**.

---

## Environment Variables

The app reads the API URL from `.env.local`, which is pre-configured:

```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Change the value if your backend runs on a different host or port.

---

## Project Structure

```
billing-frontend/
├── app/
│   ├── layout.tsx              # Root layout (Inter font, metadata)
│   ├── page.tsx                # Upload page (/)
│   ├── results/
│   │   └── page.tsx            # Results page (/results)
│   └── globals.css
├── components/
│   ├── FileDropZone.tsx        # Drag-and-drop file upload zone
│   ├── SummaryBanner.tsx       # Error rate summary at top of results
│   ├── ResultCard.tsx          # Single validation result card
│   ├── StatusBadge.tsx         # OK / ERROR badge
│   ├── IssueBadge.tsx          # Issue type badge (color-coded)
│   ├── AISection.tsx           # Expandable AI explanation block
│   └── FilterBar.tsx           # Filter tabs + search input
├── lib/
│   ├── api.ts                  # fetch wrapper for POST /billing/validate
│   └── types.ts                # TypeScript interfaces
├── .env.local
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## CSV File Schemas

| File | Required Columns |
|---|---|
| `billing.csv` | `Employee_ID, Project, Hours_Billed, Rate_Charged` |
| `contracts.csv` | `Project, Rate_per_Hour, Max_Hours_Per_Week` |
| `timesheet.csv` | `Employee_ID, Employee_Name, Project, Hours_Worked` |

---

## Features

- **Drag-and-drop upload** with click-to-browse fallback for all three CSVs
- **Real-time validation** via `POST /billing/validate`
- **Summary banner** with total records, error count, and color-coded error rate bar
- **Per-record result cards** with status badge, issue type badge, and details
- **Expandable AI analysis** for each error (explanation + suggestion)
- **Filters** (All / OK / Errors) and **search** by employee or project
- **Download Report** exports results as a timestamped JSON file
- **Fully responsive** layout for mobile and desktop
- Graceful handling of 400, 422, network, and server errors

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server at http://localhost:3000 |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
