"use client";

import { Team } from "@/data/teams";
import { useFollowTeams } from "@/hooks/useFollowTeams";

function escapeICS(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function formatICSDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function generateICS(teams: Team[], label: string): string {
  const vcal: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//My Teams Dashboard//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:My Teams - " + label,
  ];

  teams.forEach((team) => {
    // Include only upcoming matches from the full schedule
    const now = new Date();
    const allUpcoming = team.schedule.filter(
      (m) => m.status === "upcoming" && new Date(m.date) > now
    );

    allUpcoming.forEach((match) => {
      const matchDate = new Date(match.date);
      const dtStart = formatICSDate(matchDate);
      const dtEnd = formatICSDate(
        new Date(matchDate.getTime() + 2 * 60 * 60 * 1000)
      );

      vcal.push("BEGIN:VEVENT");
      vcal.push(`DTSTART:${dtStart}`);
      vcal.push(`DTEND:${dtEnd}`);
      vcal.push(
        `SUMMARY:${escapeICS(team.shortName)} vs ${escapeICS(match.opponent)}`
      );
      vcal.push(
        `DESCRIPTION:${escapeICS(
          `League: ${team.leagueName}\nVenue: ${match.venue}\nHome: ${match.isHome ? "Yes" : "No"}`
        )}`
      );
      vcal.push(`LOCATION:${escapeICS(match.venue)}`);
      vcal.push(`UID:${team.id}-${match.date}-${match.opponent.replace(/\s+/g, "-")}@my-teams`);
      vcal.push(`DTSTAMP:${formatICSDate(new Date())}`);
      vcal.push("END:VEVENT");
    });
  });

  vcal.push("END:VCALENDAR");
  return vcal.join("\r\n");
}

export default function CalendarExport({
  teams,
}: {
  teams: Team[];
}) {
  const { followedTeamIds, isHydrated } = useFollowTeams();

  function downloadICS(label: string, filteredTeams: Team[]) {
    const content = generateICS(filteredTeams, label);
    const blob = new Blob([content], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `my-teams-${label.toLowerCase().replace(/\s+/g, "-")}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Determine which teams to offer
  const followedTeams = teams.filter((t) =>
    followedTeamIds.includes(t.id)
  );
  const hasFollowed = isHydrated && followedTeams.length > 0;

  return (
    <div className="relative">
      <div className="flex items-center gap-2">
        {hasFollowed && (
          <button
            onClick={() =>
              downloadICS("Followed Teams", followedTeams)
            }
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"
            aria-label="Export followed team schedules to calendar (.ics)"
            title="Export followed teams schedule"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="hidden sm:inline">Export Schedule</span>
          </button>
        )}
        <button
          onClick={() => downloadICS("All Teams", teams)}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
            hasFollowed
              ? "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white"
              : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white"
          }`}
          aria-label="Export all team schedules to calendar (.ics)"
          title="Export all teams schedule"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="hidden sm:inline">
            {hasFollowed ? "All" : "Export Schedule"}
          </span>
        </button>
      </div>
    </div>
  );
}
