import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ status: "ok", message: "Schedule API - use ?team=barcelona|nycfc|richmond" });
}

export async function PUT(request: Request) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || authHeader !== `Bearer ${process.env.NEWS_CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const team = searchParams.get("team");

  return NextResponse.json({ success: true, updated: team || "all", timestamp: new Date().toISOString() });
}
