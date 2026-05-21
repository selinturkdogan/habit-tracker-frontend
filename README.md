# Habit Tracker Frontend

**SFWE477 – Backend Development & DevOps Fundamentals**
Selin Türkdoğan — 2103060004

React + TypeScript + Vite frontend for the Habit Tracker application.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Routing | React Router v6 |
| HTTP Client | Axios |
| Styling | CSS Custom Properties (design system) |

## Running Locally (Phase 2)

### Prerequisites

- Node.js 18+
- Backend API running at `http://localhost:8000` (see [habit-tracker-api](https://github.com/selinkbl/habit-tracker-api))

### Setup

```bash
git clone https://github.com/selinkbl/habit-tracker-frontend.git
cd habit-tracker-frontend
npm install
npm run dev
```

App is available at **http://localhost:5173**

### Environment Variables

Create a `.env.local` file to override the default API URL:

```
VITE_API_URL=http://localhost:8000/api/v1
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Auth page (login / register) |
| `/dashboard` | Today's habits with completion ring |
| `/habits` | All habits grid view |
| `/habits/:id` | Habit detail — heatmap, streak, reminders |
| `/streaks` | Streak leaderboard across all habits |
| `/profile` | User profile and timezone settings |

## Features

- Animated streak counter with "at risk" amber glow
- 90-day calendar heatmap
- Freeze token system (1 token/week, Duolingo-style)
- Reminder configuration (stored in MongoDB via API)
- Dashboard cached in Redis (5-minute TTL)
- JWT authentication with automatic token refresh on page load
