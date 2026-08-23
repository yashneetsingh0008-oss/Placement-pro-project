# Placement Pro

A React.js placement preparation platform built as a college front-end project, using **only** concepts covered in the accompanying syllabus (HTML5/CSS3, JavaScript ES6+, React fundamentals, React Hooks, and React Router — no backend, database, or state-management libraries).

## Features

- **Aptitude Practice** — interactive quiz with instant feedback, explanations, and best-score tracking
- **Coding Questions** — filterable/searchable question library (no live code execution)
- **Technical Interview Prep** — show/hide answer format across CS topics
- **HR Interview Prep** — expandable tips for common HR questions
- **Company Guides** — company cards linking to dynamic `/companies/:companyId` pages
- **Mock Test** — timed multiple-choice test with a question palette and auto-submit
- **Dashboard & Progress** — localStorage-backed progress tracking, protected behind a simulated login
- **Login Simulation** — frontend-only form demonstrating controlled components and protected routes

## Tech Stack

- React 18 (via Vite)
- React Router DOM
- Plain CSS (Box Model, Flexbox, Grid, media queries, mobile-first)
- Browser `localStorage` for persistence — no backend or database

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Folder Structure



## React Concepts Demonstrated

| Concept | Where |
|---|---|
| Components, Props, State | Throughout — e.g. `Card`, `Button`, `CompanyCard` |
| Conditional Rendering | `About` FAQ toggle, `Aptitude` result screen, `ProtectedRoute` |
| Lists & Keys | Category cards, question lists, company grid |
| `useState` | Quiz logic, filters, forms, menu toggle |
| `useEffect` | Mock test countdown timer |
| `useRef` | Focusing the Coding search input after "Clear Filters" |
| `useMemo` | Filtered coding question list |
| `useCallback` | `handleSelectCompany` passed to `CompanyCard` |
| Custom Hook | `useLocalStorage` — used across Aptitude, Coding, Technical, Mock Test, Dashboard, Progress |
| Lifting State Up | Aptitude result → `App` → `ScoreSummary` |
| Prop Drilling | `latestAptitudeResult` passed through `Layout` to `ScoreSummary` |
| React Router | Nested routes, dynamic routes (`/companies/:companyId`), protected routes, 404 page |

## Notes

- This is a **frontend-only** project. The login/register flow is a simulation for demonstrating protected routes and does not perform real authentication.
- All question/company data lives in `src/data/` as local JavaScript modules — there is no backend or external database.