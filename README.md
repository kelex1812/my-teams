# My Teams Dashboard

A Next.js sports dashboard for tracking multiple teams across different leagues. Features team standings, match countdowns, recent results, news feeds, and calendar export.

## Features

- **Team Dashboard** — Overview of all tracked teams with standings, next match, and recent results
- **Team Detail Pages** — Click any team card to view full team stats, standings, match history, and news
- **Match Countdown** — Visual countdown ring for upcoming matches, with live detection for matches within 30 minutes of kickoff
- **Calendar Export** — Download upcoming matches as .ics calendar files
- **Responsive Design** — Optimized for mobile and desktop with dark theme

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18.17+ or 20+
- npm, yarn, pnpm, or bun

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/           # API routes (news, schedule)
│   ├── team/[id]/     # Dynamic team detail pages
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Main dashboard entry point
│   └── globals.css    # Global styles
├── components/
│   ├── CountdownRing.tsx  # Circular countdown timer
│   ├── CalendarExport.tsx # ICS calendar export
│   ├── NewsFeed.tsx       # Team news items
│   ├── StandingsTable.tsx # League standings
│   ├── TeamCard.tsx       # Team overview card
│   └── Dashboard.tsx      # Main dashboard layout
└── data/
    └── teams.ts     # Team data (crests, standings, matches, news)
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Deployment

This project is configured for Vercel deployment.

### Vercel Deploy

1. Push code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Visit [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Click Deploy (no environment variables needed — the app uses seed data)

### Environment Variables

None required. The app runs with fully seeded data.

## License

MIT
