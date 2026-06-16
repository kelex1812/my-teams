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
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-500 border-b border-slate-800">
              <th className="pb-2 text-left font-medium">#</th>
              <th className="pb-2 text-left font-medium">Team</th>
              <th className="pb-2 text-center font-medium hidden sm:table-cell">P</th>
              <th className="pb-2 text-center font-medium hidden sm:table-cell">W</th>
              <th className="pb-2 text-center font-medium hidden sm:table-cell">D</th>
              <th className="pb-2 text-center font-medium hidden sm:table-cell">L</th>
              <th className="pb-2 text-center font-medium hidden md:table-cell">GF</th>
              <th className="pb-2 text-center font-medium hidden md:table-cell">GA</th>
              <th className="pb-2 text-center font-medium hidden md:table-cell">GD</th>
              <th className="pb-2 text-center font-medium">Pts</th>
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
                >
                  <td className="py-2 pr-2">
                    <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-xs font-bold ${
                      s.position <= 1 ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-800 text-slate-400"
                    }`}>
                      {s.position}
                    </span>
                  </td>
                  <td className={`py-2 ${isThisTeam ? "text-white font-semibold" : "text-slate-300"}`}>
                    {s.team}
                    {isThisTeam && <span className="ml-1 text-emerald-400 text-xs">●</span>}
                  </td>
                  <td className="py-2 text-center text-slate-400 hidden sm:table-cell">{s.played}</td>
                  <td className="py-2 text-center text-slate-400 hidden sm:table-cell">{s.won}</td>
                  <td className="py-2 text-center text-slate-400 hidden sm:table-cell">{s.drawn}</td>
                  <td className="py-2 text-center text-slate-400 hidden sm:table-cell">{s.lost}</td>
                  <td className="py-2 text-center text-slate-400 hidden md:table-cell">{s.goalsFor}</td>
                  <td className="py-2 text-center text-slate-400 hidden md:table-cell">{s.goalsAgainst}</td>
                  <td className={`py-2 text-center hidden md:table-cell ${s.goalDifference > 0 ? "text-emerald-400" : s.goalDifference < 0 ? "text-red-400" : "text-slate-400"}`}>
                    {s.goalDifference > 0 ? "+" : ""}{s.goalDifference}
                  </td>
                  <td className="py-2 text-center font-bold text-slate-200">{s.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
