# Sentinel — Frontend

Personnel Management System — a full-stack CRUD application for managing military personnel records, built with the MERN stack and enhanced with AI-generated insights.

This repository contains the **React frontend** for Sentinel. The backend/API repository is available separately.

**Live Demo:** _add your Vercel URL here_
**Backend Repo:** _add your backend GitHub link here_

---

## Overview

Sentinel lets an admin manage a roster of personnel (army, airforce, navy) with full create, read, update, and delete functionality, along with search, filtering, pagination, and a real-time distribution chart. An AI Insights panel automatically summarizes the current roster using an LLM served through Groq's inference API.

---

## Features

- **Full CRUD** — add, edit, delete, and view personnel records
- **Search & Filter** — search by name/unit, filter by category and status
- **Pagination** — server-side pagination for large datasets
- **Distribution Chart** — live bar chart of personnel by category (Recharts)
- **AI Insights** — auto-generated summary of the current roster via an LLM (Groq API)
- **Activity Feed** — automatic audit trail of every create/update/delete action
- **CSV Export** — download the current personnel list as a CSV file
- **Dark, Responsive UI** — custom SCSS design system, mobile-first responsive layout with a card view on small screens
- **Form Validation** — client-side validation with React Hook Form + Yup, mirrored by server-side validation
- **Toast Notifications** — real-time feedback on every action

---

## Tech Stack

| Category | Tools |
|---|---|
| Framework | React (Create React App) |
| Styling | SCSS (7-1 architecture), custom design system |
| Forms | React Hook Form, Yup |
| HTTP | Axios |
| Charts | Recharts |
| Notifications | react-hot-toast |
| Icons | react-icons |
| CSV Export | PapaParse, file-saver |
| UI Primitives | React Bootstrap (Modal) |

---

## Project Structure

```
src/
├── api/            # Axios instance and API call functions
├── components/
│   ├── common/       # Reusable UI (Button, Badge, Select, SearchBar, Pagination, Loader)
│   ├── layout/        # Header, PageWrapper
│   ├── personnel/      # Table, Form, Modal, Filters
│   ├── charts/          # Distribution chart
│   ├── insights/         # AI Insights card
│   └── activityLog/       # Activity feed
├── hooks/             # Custom hooks (usePersonnel, useModal, useInsights, useActivityLog)
├── pages/              # Dashboard page
├── styles/             # SCSS (abstracts, base, layout, components, pages)
├── utils/              # CSV export, date formatting helpers
├── validators/          # Yup validation schemas
├── App.jsx
└── index.js
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- The [Sentinel backend](#) running locally or deployed

### Installation

```bash
git clone <your-frontend-repo-url>
cd frontend
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```
REACT_APP_API_URL=http://localhost:5000/api
```

For production, point this to your deployed backend URL (e.g. Railway).

### Run Locally

```bash
npm start
```

The app runs at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

---

## Deployment

This app is deployed on **Vercel**. To deploy your own copy:

1. Push this repository to GitHub
2. Import the project into Vercel
3. Set the `REACT_APP_API_URL` environment variable to your deployed backend URL
4. Deploy

---

## Related Repository

- **Backend / API:** _link to your backend repo_

---

## Author

Built by **[Your Name]** as a full-stack portfolio project.