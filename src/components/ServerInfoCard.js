export default function ServerInfoCard({ info }) {
  const raw = info?.raw || {};
  const playerCount = `${info?.players?.length || 0}/${info?.maxplayers || 64}`;

  const specs = [
    ['Status', raw.gamestatus || 'openplaying'],
    ['Players', playerCount],
    ['Dedicated', raw.bf2_dedicated ?? '1'],
    ['OS', raw.bf2_os || 'linux'],
    ['Version', raw.gamever || '-'],
    ['Mod', raw.gamevariant || 'bf2'],
    ['Ranked', raw.bf2_ranked ?? '1'],
    ['Pure', raw.bf2_pure ?? '1'],
    ['BattleRecorder', raw.bf2_autorec ?? '0'],
    ['BattleCommo', raw.bf2_voip ?? '1'],
    ['PunkBuster', raw.bf2_anticheat ?? '1'],
    ['Password', info?.password ? '1' : '0'],
    ['TK Mode', raw.bf2_tkmode || 'Punish'],
    ['Vehicles', raw.bf2_vehicles ?? '1'],
    ['Friendly Fire', raw.bf2_ff ?? '1'],
    ['Autobalance', raw.bf2_autobal ?? '1'],
    ['Rounds per Map', raw.bf2_rounds ?? '1'],
    ['Global Unlocks', raw.bf2_globalunlocks ?? '1'],
    ['Spawn Time', raw.bf2_spawntime ?? '15'],
    ['Bot Ratio', raw.bf2_botratio ?? '0'],
    ['Time Limit', raw.timelimit ?? '0'],
    ['Number of Bots', raw.bf2_bots ?? '0'],
    ['Ticket Ratio', raw.bf2_ticketratio ?? '100'],
    ['Bot Difficulty', raw.bf2_botdiff ?? '0'],
  ];

  return (
    <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
      <div className="bg-slate-800/70 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-400">
        Server Info
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border-b border-slate-800/60 text-xs">
        {specs.map(([label, val]) => (
          <div
            key={label}
            className="grid grid-cols-2 border-b border-slate-800/60 hover:bg-slate-800/30"
          >
            <div className="py-2 px-4 font-semibold text-slate-300 bg-slate-950/40">
              {label}
            </div>
            <div className="py-2 px-4 font-mono text-slate-200 break-all">
              {String(val)}
            </div>
          </div>
        ))}
      </div>

      {raw.sponsortext && (
        <div className="p-4">
          <div className="text-xs font-bold uppercase text-slate-400 mb-1">Server Message</div>
          <p className="text-xs text-slate-300">{raw.sponsortext}</p>
        </div>
      )}
    </div>
  );
}
