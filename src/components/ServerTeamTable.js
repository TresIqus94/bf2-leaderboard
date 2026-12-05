import Link from 'next/link';
import { TEAM_FLAGS } from '../lib/servers-config';

export default function ServerTeamTable({ teamKey, players }) {
  const key = (teamKey || 'us').toLowerCase();
  const meta = TEAM_FLAGS[key] || { name: key.toUpperCase(), flag: `${key}.png` };

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
      <div className="bg-slate-800/80 px-4 py-2 text-center text-xs font-bold uppercase tracking-wider text-white">
        {meta.name}
      </div>
      <div className="h-24 bg-slate-950 flex items-center justify-center border-b border-slate-800 overflow-hidden">
        <img
          src={`/game-images/armies/${meta.flag}`}
          alt={meta.name}
          className="w-full h-full object-cover opacity-85"
        />
      </div>

      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-slate-800 text-slate-400 uppercase bg-slate-950/60">
            <th className="py-2 px-3">#</th>
            <th className="py-2 px-3">Player Name</th>
            <th className="py-2 px-3">Score</th>
            <th className="py-2 px-3">Kills</th>
            <th className="py-2 px-3">Deaths</th>
            <th className="py-2 px-3">Ping</th>
            <th className="py-2 px-3">AI</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60">
          {players.length === 0 ? (
            <tr>
              <td colSpan={7} className="py-4 px-3 text-center text-slate-500">
                No players on this team
              </td>
            </tr>
          ) : (
            players.map((p, idx) => (
              <tr key={`${p.name}-${idx}`} className="hover:bg-slate-800/40">
                <td className="py-2 px-3 font-mono text-slate-400">{idx + 1}</td>
                <td className="py-2 px-3 font-semibold">
                  <Link href={`/?q=${encodeURIComponent(p.name)}`} className="text-amber-400 hover:underline">
                    {p.name}
                  </Link>
                </td>
                <td className="py-2 px-3 font-mono font-bold text-white">{p.raw?.score ?? 0}</td>
                <td className="py-2 px-3 font-mono">{p.raw?.kills ?? 0}</td>
                <td className="py-2 px-3 font-mono">{p.raw?.deaths ?? 0}</td>
                <td className="py-2 px-3 font-mono text-slate-400">{p.ping ?? 0}</td>
                <td className="py-2 px-3 font-mono text-slate-400">
                  {p.raw?.AIBot === '1' ? 'Yes' : 'No'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}
