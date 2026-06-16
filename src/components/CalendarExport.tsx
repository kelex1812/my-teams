"use client";

import { Team } from "@/data/teams";

export default function CalendarExport({ teams }: { teams: Team[] }) {
  function generateICS() {
    const vcal = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//My Teams Dashboard//EN', 'CALSCALE:GREGORIAN'];

    teams.forEach((team) => {
      // Add next match
      vcal.push('BEGIN:VEVENT');
      const matchDate = new Date(team.nextMatch.date);
      const dtStart = matchDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      const dtEnd = new Date(matchDate.getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      vcal.push(`DTSTART:${dtStart}`);
      vcal.push(`DTEND:${dtEnd}`);
      vcal.push(`SUMMARY:${team.name} vs ${team.nextMatch.opponent}`);
      vcal.push(`DESCRIPTION:League: ${team.leagueName}\\nVenue: ${team.nextMatch.venue}\\nHome: ${team.nextMatch.isHome ? 'Yes' : 'No'}`);
      vcal.push(`LOCATION:${team.nextMatch.venue}`);
      vcal.push('END:VEVENT');

      // Add recent results (completed matches only)
      team.recentResults.forEach((match) => {
        if (match.status === 'completed' && match.score) {
          vcal.push('BEGIN:VEVENT');
          const matchDate = new Date(match.date);
          const dtStart = matchDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
          const dtEnd = new Date(matchDate.getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
          vcal.push(`DTSTART:${dtStart}`);
          vcal.push(`DTEND:${dtEnd}`);
          vcal.push(`SUMMARY:Result: ${team.name} ${match.score.home} - ${match.score.away} ${match.opponent}`);
          vcal.push(`DESCRIPTION:Final Score\\nLeague: ${team.leagueName}\\nVenue: ${match.venue}\\n${team.name} ${match.score.home} - ${match.score.away} ${match.opponent}`);
          vcal.push('END:VEVENT');
        }
      });
    });

    vcal.push('END:VCALENDAR');
    return vcal.join('\r\n');
  }

  function downloadICS() {
    const content = generateICS();
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'my-teams-schedule.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <button
      onClick={downloadICS}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <span className="hidden sm:inline">Export Schedule</span>
    </button>
  );
}
