"use client";

import { allTeams } from "@/data/teams";
import TeamCard from "./TeamCard";
import CalendarExport from "./CalendarExport";
import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              My Teams
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">Barcelona · NYCFC · Richmond Kickers</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/feed"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              My Feed
            </Link>
            <CalendarExport teams={allTeams} />
          </div>
        </div>
      </header>

      {/* Team Cards */}
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {allTeams.map((team) => (
          <Link href={`/team/${team.id}`} key={team.id} className="block focus:outline-none">
            <TeamCard team={team} />
          </Link>
        ))}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/30 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-slate-500">
          <p>Data is seeded with 2026 season information. Last updated: June 15, 2026.</p>
        </div>
      </footer>
    </main>
  );
}
