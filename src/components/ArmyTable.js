import { ARMY_LABELS, formatPlaytime } from '../lib/bf2-constants';

export default function ArmyTable({ army }) {
  return (
    <section className="bg-slate-900 border border-slate-800 rounded-lg p-6">
      <h2 className="text-lg font-bold mb-4 text-amber-400">Army Statistics</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
              <th className="py-2">Theater</th>
              <th className="py-2">Time</th>
              <th className="py-2">Wins</th>
              <th className="py-2">Losses</th>
              <th className="py-2">Ratio</th>
              <th className="py-2">B.R.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {ARMY_LABELS.map((label, i) => {
              const time = army[`time${i}`] || 0;
              const wins = army[`win${i}`] || 0;
              const losses = army[`loss${i}`] || 0;
              const bestRound = army[`best${i}`] || army[`brnd${i}`] || 0;
              const ratio = losses > 0 ? (wins / losses).toFixed(2) : wins.toFixed(2);

              return (
                <tr key={label} className="hover:bg-slate-800/30">
                  <td className="py-2 font-medium text-slate-200">{label}</td>
                  <td className="py-2 font-mono text-slate-400">{formatPlaytime(time)}</td>
                  <td className="py-2 font-mono">{wins.toLocaleString()}</td>
                  <td className="py-2 font-mono">{losses.toLocaleString()}</td>
                  <td className="py-2 font-mono">{ratio}</td>
                  <td className="py-2 font-mono text-amber-400">{bestRound.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
