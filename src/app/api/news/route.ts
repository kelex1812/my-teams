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
// RSS feed sources would be parsed here in production
//   e.g., barcelona: fcbarcelona.com, marca.com
//   e.g., nycfc: nycfc.com, mlssoccer.com
//   e.g., richmond: richmondkickers.com, uslleagueone.com
async function fetchNews(): Promise<NewsItem[]> {
  // In production, we'd parse RSS feeds. For now, we return structured data
  // that gets seeded with the team data.
  // The Vercel cron job updates the seeded data file with fresh content.
  return [];
}

// GET - Fetch news for all teams
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const teamId = searchParams.get("team");

  try {
    if (teamId) {
      const news = await fetchNews();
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

  // Refresh news (placeholder — RSS parsing not yet implemented)
  await fetchNews();

  return NextResponse.json({ success: true, updated: teamId || "all" });
}
