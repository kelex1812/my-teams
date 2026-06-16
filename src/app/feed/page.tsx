"use client";

import Link from "next/link";
import { useFollowTeams } from "@/hooks/useFollowTeams";
import {
  allTeams,
  generateContentForTeam,
} from "@/data/teams";
import { useState } from "react";

const ITEMS_PER_PAGE = 10;

export default function FeedPage() {
  const {
    followedTeamIds,
    isHydrated,
    clearAllFollows,
  } = useFollowTeams();
  const [page, setPage] = useState(0);

  if (!isHydrated) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <p className="text-slate-500">Loading your feed...</p>
        </div>
      </main>
    );
  }

  if (followedTeamIds.length === 0) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100">
        <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-white">My Feed</h1>
            <Link
              href="/"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              &larr; Dashboard
            </Link>
          </div>
        </header>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="max-w-md mx-auto">
            <svg
              className="w-16 h-16 mx-auto text-slate-700 mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
            <h2 className="text-2xl font-bold text-white mb-3">
              Your feed is empty
            </h2>
            <p className="text-slate-400 mb-8">
              Follow teams to see match previews, recaps, and news all in one
              place. Visit a team page and click &quot;Follow&quot; to get
              started.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors"
            >
              Browse Teams
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Gather content from followed teams
  const followedTeams = allTeams.filter((t) =>
    followedTeamIds.includes(t.id)
  );

  const allContent = followedTeams
    .flatMap((team) => [
      // Auto-generated match previews and recaps
      ...generateContentForTeam(team).map((item) => ({
        ...item,
        teamName: team.name,
        teamShortName: team.shortName,
        teamCrest: team.crestUrl,
        teamColor: team.primaryColor,
      })),
      // External news articles
      ...team.news.map((newsItem) => ({
        id: `news-${team.id}-${newsItem.title.slice(0, 30)}`,
        teamId: team.id,
        type: "article" as const,
        title: newsItem.title,
        body: `From ${newsItem.source}`,
        publishedAt: new Date(
          newsItem.publishedAt
        ).toISOString(),
        matchDate: newsItem.publishedAt,
        opponent: "",
        isHome: true,
        venue: "",
        teamName: team.name,
        teamShortName: team.shortName,
        teamCrest: team.crestUrl,
        teamColor: team.primaryColor,
        source: newsItem.source,
        url: newsItem.url,
      })),
    ])
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime()
    );

  const totalPages = Math.ceil(allContent.length / ITEMS_PER_PAGE);
  const paginatedContent = allContent.slice(
    page * ITEMS_PER_PAGE,
    (page + 1) * ITEMS_PER_PAGE
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">My Feed</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {allContent.length} item{allContent.length !== 1 ? "s" : ""} from{" "}
              {followedTeams.length} team
              {followedTeams.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              &larr; Dashboard
            </Link>
            {followedTeams.length > 0 && (
              <button
                onClick={clearAllFollows}
                className="text-xs text-red-400/70 hover:text-red-400 transition-colors"
              >
                Unfollow all
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Feed Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
        {paginatedContent.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm overflow-hidden"
          >
            <div className="px-5 py-4">
              <div className="flex items-start gap-3">
                {/* Team indicator */}
                <div
                  className="w-1 self-stretch rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.teamColor }}
                  aria-hidden="true"
                />

                <div className="flex-1 min-w-0">
                  {/* Team name + type */}
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-medium text-slate-400">
                      {item.teamName}
                    </span>
                    <span className="text-xs text-slate-600" aria-hidden="true">·</span>
                    <span
                      className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                        item.type === "preview"
                          ? "bg-cyan-500/10 text-cyan-400"
                          : item.type === "recap"
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-blue-500/10 text-blue-400"
                      }`}
                    >
                      {item.type}
                    </span>
                  </div>

                  {/* Title */}
                  {"url" in item && item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors"
                    >
                      {item.title}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                  )}

                  {/* Body */}
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
                    {item.body}
                  </p>

                  {/* Metadata */}
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[11px] text-slate-500">
                      {new Date(item.publishedAt).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        }
                      )}
                    </span>
                    {"source" in item && item.source && (
                      <>
                        <span className="text-[11px] text-slate-600" aria-hidden="true">·</span>
                        <span className="text-[11px] text-slate-500">
                          {item.source}
                        </span>
                      </>
                    )}
                    {"score" in item && item.score && (
                      <>
                        <span className="text-[11px] text-slate-600" aria-hidden="true">·</span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {item.score.home} - {item.score.away}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 py-6">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-sm text-slate-500">
              Page {page + 1} of {totalPages}
            </span>
            <button
              onClick={() =>
                setPage(Math.min(totalPages - 1, page + 1))
              }
              disabled={page >= totalPages - 1}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
