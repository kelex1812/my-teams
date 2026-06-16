import Link from "next/link";
import { notFound } from "next/navigation";
import { allTeams } from "@/data/teams";
import type { Metadata } from "next";
import Image from "next/image";
import CountdownRing from "@/components/CountdownRing";
import StandingsTable from "@/components/StandingsTable";
import NewsFeed from "@/components/NewsFeed";
import FollowButton from "@/components/FollowButton";
import ContentFeed from "@/components/ContentFeed";
import { generateContentForTeam } from "@/data/teams";

interface TeamDetailPageProps {
  params: Promise<{ id: string }>;
}

interface Match {
  date: string;
  opponent: string;
  venue: string;
  isHome: boolean;
  score?: { home: number; away: number };
  status: "upcoming" | "completed";
}

function getTeamById(id: string) {
  return allTeams.find((team) => team.id === id);
}

export async function generateStaticParams() {
  return allTeams.map((team) => ({ id: team.id }));
}

export async function generateMetadata({ params }: TeamDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const team = getTeamById(id);
  if (!team) return { title: "Team Not Found" };

  return {
    title: `${team.name} | My Teams Dashboard`,
    description: `${team.name} - ${team.leagueName} standings, next match, and news`,
  };
}

export default async function TeamDetailPage({ params }: TeamDetailPageProps) {
  const { id } = await params;
  const team = getTeamById(id);

  if (!team) {
    notFound();
  }

  const date = new Date(team.nextMatch.date);
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();

  const isLive = diffMs > 0 && diffMs < 5 * 60 * 1000;
  const isUpcoming = diffMs > 5 * 60 * 1000;

  const days = Math.floor(Math.abs(diffMs) / (1000 * 60 * 60 * 24));
  const hours = Math.floor((Math.abs(diffMs) % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const standings = team.standings;
  const teamStanding = standings.find((s) => s.team === team.name);
  const pos = teamStanding ? teamStanding.position : "-";
  const pts = teamStanding ? teamStanding.points : 0;
  const gd = teamStanding ? teamStanding.goalDifference : 0;

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors mb-4 inline-block">
            &larr; Back to Dashboard
          </Link>
          <div className="flex items-center gap-5">
            <div className="relative w-20 h-20 flex-shrink-0">
              <Image
                src={team.crestUrl}
                alt={`${team.name} crest`}
                width={80}
                height={80}
                className="rounded-lg object-contain"
                unoptimized
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{team.name}</h1>
              <p className="text-slate-400 mt-1">{team.leagueName}</p>
            </div>
            <div className="ml-auto">
              <FollowButton teamId={team.id} />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Position</p>
            <p className="text-2xl font-bold text-white mt-1">{pos}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Points</p>
            <p className="text-2xl font-bold text-white mt-1">{pts}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Goal Diff</p>
            <p className={`text-2xl font-bold mt-1 ${gd > 0 ? "text-emerald-400" : gd < 0 ? "text-red-400" : "text-white"}`}>
              {gd > 0 ? "+" : ""}{gd}
            </p>
          </div>
        </div>

        {/* Next Match */}
        <div
          className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm overflow-hidden"
          style={{ borderLeftWidth: "3px", borderLeftColor: team.primaryColor }}
          role="region"
          aria-label="Next match"
        >
          <div className="px-6 py-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">Next Match</p>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0">
                {isLive ? (
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold text-white bg-red-500 animate-pulse"
                    role="status"
                    aria-label="Match is currently live"
                  >
                    LIVE
                  </div>
                ) : isUpcoming ? (
                  <CountdownRing days={days} hours={hours} teamColor={team.primaryColor} />
                ) : (
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-xs font-bold text-slate-400 bg-slate-800"
                    aria-label="Match has already concluded"
                  >
                    {diffMs > 0 ? "UP" : "FT"}
                  </div>
                )}
              </div>
              <div>
                <p className="text-xl font-semibold text-white">
                  vs {team.nextMatch.opponent}
                  <span className="text-slate-400 font-normal text-lg ml-2">
                    {team.nextMatch.isHome ? "H" : "A"}
                  </span>
                </p>
                <p className="text-sm text-slate-400 mt-1">{formattedDate}</p>
                <p className="text-xs text-slate-500 mt-0.5">{team.nextMatch.venue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Results */}
        <div
          className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm overflow-hidden"
          style={{ borderLeftWidth: "3px", borderLeftColor: team.primaryColor }}
          role="region"
          aria-label="Recent results"
        >
          <div className="px-6 py-5">
            <RecentResults results={team.recentResults} />
          </div>
        </div>

        {/* Standings */}
        <div
          className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm overflow-hidden"
          style={{ borderLeftWidth: "3px", borderLeftColor: team.primaryColor }}
          role="region"
          aria-label="League standings"
        >
          <div className="px-6 py-5">
            <StandingsTable standings={team.standings} teamName={team.name} />
          </div>
        </div>

        {/* News */}
        <div
          className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm overflow-hidden"
          style={{ borderLeftWidth: "3px", borderLeftColor: team.primaryColor }}
          role="region"
          aria-label="Team news"
        >
          <div className="px-6 py-5">
            <NewsFeed news={team.news} />
          </div>
        </div>

        {/* Auto-generated Content */}
        <div
          className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm overflow-hidden"
          style={{ borderLeftWidth: "3px", borderLeftColor: team.primaryColor }}
          role="region"
          aria-label="Match previews and recaps"
        >
          <div className="px-6 py-5">
            <ContentFeed items={generateContentForTeam(team)} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/30 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-slate-500">
          <p>Data is seeded with 2026 season information.</p>
        </div>
      </footer>
    </main>
  );
}

function RecentResults({ results }: { results: Match[] }) {
  if (!results || results.length === 0) {
    return (
      <div>
        <h3 className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">
          Recent Results
        </h3>
        <p className="text-sm text-slate-500 italic">No recent results to display.</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">
        Recent Results
      </h3>
      <div className="space-y-2">
        {results.map((match, i) => {
          const score = match.score;
          const resultColor = score
            ? match.isHome
              ? score.home > score.away
                ? "text-emerald-400"
                : score.home === score.away
                  ? "text-amber-400"
                  : "text-red-400"
              : score.away > score.home
                ? "text-emerald-400"
                : score.home === score.away
                  ? "text-amber-400"
                  : "text-red-400"
            : "text-slate-400";
          const result = score
            ? match.isHome
              ? score.home > score.away
                ? "W"
                : score.home === score.away
                  ? "D"
                  : "L"
              : score.away > score.home
                ? "W"
                : score.home === score.away
                  ? "D"
                  : "L"
            : "?";

          return (
            <div
              key={i}
              className="flex items-center justify-between py-2 border-b border-slate-800/50 last:border-0"
            >
              <div className="flex items-center gap-3 flex-1">
                <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                  result === "W" ? "bg-emerald-500/10 text-emerald-400" : result === "D" ? "bg-amber-500/10 text-amber-400" : "bg-red-500/10 text-red-400"
                }`} aria-label={`Result: ${result}`}>
                  {result}
                </span>
                <span className="text-sm text-slate-300">
                  {match.opponent}
                  <span className="text-slate-500 ml-1">({match.isHome ? "H" : "A"})</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-sm font-bold ${resultColor}`} aria-label={`Score: ${score?.home} - ${score?.away}`}>
                  {score?.home} - {score?.away}
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(match.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
