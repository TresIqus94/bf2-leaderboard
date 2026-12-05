import { WEAPON_LABELS } from '../lib/bf2-constants';

export default function WeaponsTable({ weapons }) {
  return (
    <section className="bg-slate-900 border border-slate-800 rounded-lg p-6">
      <h2 className="text-lg font-bold mb-4 text-amber-400">Weapon Statistics</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
              <th className="py-2">Weapon</th>
              <th className="py-2">Kills</th>
              <th className="py-2">Deaths</th>
              <th className="py-2">Accuracy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {WEAPON_LABELS.map((label, i) => {
              const kills = weapons[`kills${i}`] || 0;
              const deaths = weapons[`deaths${i}`] || 0;
              const fired = weapons[`fired${i}`] || 0;
              const hit = weapons[`hit${i}`] || 0;
              const acc = fired > 0 ? ((hit / fired) * 100).toFixed(1) : '0.0';

              return (
                <tr key={label} className="hover:bg-slate-800/30">
                  <td className="py-2 font-medium text-slate-200">{label}</td>
                  <td className="py-2 font-mono">{kills.toLocaleString()}</td>
                  <td className="py-2 font-mono">{deaths.toLocaleString()}</td>
                  <td className="py-2 font-mono text-slate-300">{acc}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
