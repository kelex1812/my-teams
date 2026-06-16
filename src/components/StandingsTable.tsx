interface Standing {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export default function StandingsTable({ standings, teamName }: { standings: Standing[]; teamName: string }) {
  return (
    <div>
      <h3 className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">
        Standings
      </h3>
      <div className="overflow-x-auto" role="region" aria-label="League standings table">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-500 border-b border-slate-800">
              <th className="pb-2 text-left font-medium" scope="col">#</th>
              <th className="pb-2 text-left font-medium" scope="col">Team</th>
              <th className="pb-2 text-center font-medium hidden sm:table-cell" scope="col">P</th>
              <th className="pb-2 text-center font-medium hidden sm:table-cell" scope="col">W</th>
              <th className="pb-2 text-center font-medium hidden sm:table-cell" scope="col">D</th>
              <th className="pb-2 text-center font-medium hidden sm:table-cell" scope="col">L</th>
              <th className="pb-2 text-center font-medium hidden md:table-cell" scope="col">GF</th>
              <th className="pb-2 text-center font-medium hidden md:table-cell" scope="col">GA</th>
              <th className="pb-2 text-center font-medium hidden md:table-cell" scope="col">GD</th>
              <th className="pb-2 text-center font-medium" scope="col">Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((s) => {
              const isThisTeam = s.team === teamName;
              return (
                <tr
                  key={s.position}
                  className={`border-b border-slate-800/50 last:border-0 ${
                    isThisTeam ? "bg-slate-800/40" : ""
                  }`}
                  {...(isThisTeam ? { "aria-label": `${s.team} - your team, position ${s.position}` } : {})}
                >
                  <td className="py-2 pr-2">
                    <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-xs font-bold ${
                      s.position <= 1 ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-800 text-slate-400"
                    }`} aria-hidden="true">
                      {s.position}
                    </span>
                  </td>
                  <td className={`py-2 ${isThisTeam ? "text-white font-semibold" : "text-slate-300"}`}>
                    {s.team}
                    {isThisTeam && <span className="ml-1 text-emerald-400 text-xs" aria-hidden="true">●</span>}
                  </td>
                  <td className="py-2 text-center text-slate-400 hidden sm:table-cell" aria-hidden="true">{s.played}</td>
                  <td className="py-2 text-center text-slate-400 hidden sm:table-cell" aria-hidden="true">{s.won}</td>
                  <td className="py-2 text-center text-slate-400 hidden sm:table-cell" aria-hidden="true">{s.drawn}</td>
                  <td className="py-2 text-center text-slate-400 hidden sm:table-cell" aria-hidden="true">{s.lost}</td>
                  <td className="py-2 text-center text-slate-400 hidden md:table-cell" aria-hidden="true">{s.goalsFor}</td>
                  <td className="py-2 text-center text-slate-400 hidden md:table-cell" aria-hidden="true">{s.goalsAgainst}</td>
                  <td className={`py-2 text-center hidden md:table-cell ${s.goalDifference > 0 ? "text-emerald-400" : s.goalDifference < 0 ? "text-red-400" : "text-slate-400"}`} aria-hidden="true">
                    {s.goalDifference > 0 ? "+" : ""}{s.goalDifference}
                  </td>
                  <td className="py-2 text-center font-bold text-slate-200" aria-hidden="true">{s.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
