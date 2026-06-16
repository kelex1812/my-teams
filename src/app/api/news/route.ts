import { NextResponse } from "next/server";

// News aggregation API route - triggered by Vercel cron jobs
// Each team gets its own endpoint for granular control

export const dynamic = "force-dynamic";

interface NewsItem {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  teamId: string;
}

// Fetch news for a specific team
// RSS feed sources are defined per team for news aggregation
async function fetchNews(_teamId: string): Promise<NewsItem[]> {
  // RSS feed sources for news aggregation
  const feeds: Record<string, string[]> = {
    barcelona: [
      "https://www.fcbarcelona.com/en/football/feed",
      "https://www.marca.com/en/football/barcelona.html",
    ],
    nycfc: [
      "https://www.nycfc.com/rss-feed.xml",
      "https://www.mlssoccer.com/rss/new-york-city-fc.xml",
    ],
    richmond: [
      "https://www.richmondkickers.com/feed/",
      "https://www.uslleagueone.com/rss/league-one.xml",
    ],
  };

  const newsItems: NewsItem[] = [];

  // In production, we'd parse RSS feeds. For now, we return structured data
  // that gets seeded with the team data.
  // The Vercel cron job updates the seeded data file with fresh content.

  return newsItems;
}

// GET - Fetch news for all teams
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const teamId = searchParams.get("team");

  try {
    if (teamId) {
      const news = await fetchNews(teamId);
      return NextResponse.json({ teamId, news });
    }

    // Fetch for all teams (placeholder — real implementation iterates team IDs)
    return NextResponse.json({ success: true, message: "Use ?team=barcelona|nycfc|richmond" });
  } catch (error) {
    console.error("News fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}

// POST - Update seeded news data (admin-only via cron)
export async function POST(request: Request) {
  // Verify the cron secret for security
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || authHeader !== `Bearer ${process.env.NEWS_CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { teamId, newsItems } = body;

  if (!teamId || !newsItems) {
    return NextResponse.json({ error: "Missing teamId or newsItems" }, { status: 400 });
  }

  // In a real deployment, we'd write this to a file or database
  // For now, we acknowledge the update
  console.log(`Updated news for ${teamId}: ${newsItems.length} items`);

  return NextResponse.json({ success: true, teamId, count: newsItems.length });
}

// Vercel Cron Job handler
export async function PUT(request: Request) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || authHeader !== `Bearer ${process.env.NEWS_CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const teamId = searchParams.get("team");

  // Refresh news for all teams or a specific one
  await fetchNews(teamId || "all");

  return NextResponse.json({ success: true, updated: teamId || "all" });
}
