import { formatPlaytime } from '../lib/bf2-constants';

function StatRow({ label, value, highlight = false }) {
  return (
    <div className="flex justify-between items-center py-2 px-4 text-xs hover:bg-slate-800/40">
      <span className="text-slate-300 font-medium">{label}</span>
      <span className={`font-mono ${highlight ? 'text-amber-400 font-bold' : 'text-slate-100'}`}>
        {value}
      </span>
    </div>
  );
}

function SubHeader({ title }) {
  return (
    <div className="bg-slate-950/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400 border-y border-slate-800/80">
      {title}
    </div>
  );
}

export default function PlayerSummaryGrid({ player, weapons }) {
  const totalTime = player.time || 0;
  const totalMinutes = totalTime / 60;
  const rounds = player.rounds || (player.wins || 0) + (player.losses || 0);

  // Calculate overall accuracy across all 9 weapon slots (fixes NAN%)
  let totalFired = 0;
  let totalHit = 0;
  for (let i = 0; i < 9; i++) {
    totalFired += weapons[`fired${i}`] || 0;
    totalHit += weapons[`hit${i}`] || 0;
  }
  const accuracy = totalFired > 0 ? `${((totalHit / totalFired) * 100).toFixed(2)}%` : '0.00%';

  const spm = totalMinutes > 0 ? (player.score / totalMinutes).toFixed(3) : '0.000';
  const kd = player.deaths > 0 ? (player.kills / player.deaths).toFixed(2) : (player.kills || 0).toFixed(2);
  const wlRatio = player.losses > 0 ? (player.wins / player.losses).toFixed(2) : (player.wins || 0).toFixed(2);

  const kpm = totalMinutes > 0 ? (player.kills / totalMinutes).toFixed(3) : '0.000';
  const kpr = rounds > 0 ? (player.kills / rounds).toFixed(2) : '0.00';
  const dpm = totalMinutes > 0 ? (player.deaths / totalMinutes).toFixed(3) : '0.000';
  const dpr = rounds > 0 ? (player.deaths / rounds).toFixed(2) : '0.00';

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Column 1: Player Profile */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
        <div className="bg-slate-800/80 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white">
          Player Profile
        </div>
        <SubHeader title="Scores" />
        <div className="divide-y divide-slate-800/50">
          <StatRow label="Global" value={(player.score || 0).toLocaleString()} highlight />
          <StatRow label="Team" value={(player.teamscore || 0).toLocaleString()} />
          <StatRow label="Combat" value={(player.skillscore || 0).toLocaleString()} />
          <StatRow label="Commander" value={(player.cmdscore || 0).toLocaleString()} />
        </div>
        <SubHeader title="Time" />
        <div className="divide-y divide-slate-800/50">
          <StatRow label="Parachute" value={formatPlaytime(player.parachutetime || 0)} />
          <StatRow label="Commander" value={formatPlaytime(player.cmdtime || 0)} />
          <StatRow label="Squad Leader" value={formatPlaytime(player.sqltime || 0)} />
          <StatRow label="Squad Member" value={formatPlaytime(player.sqmtime || 0)} />
          <StatRow label="Lone Wolf" value={formatPlaytime(player.lwtime || 0)} />
          <StatRow label="Total" value={formatPlaytime(totalTime)} highlight />
        </div>
      </div>

      {/* Column 2: Team Profile */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
        <div className="bg-slate-800/80 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white">
          Team Profile
        </div>
        <div className="divide-y divide-slate-800/50">
          <StatRow
            label="Wins & Losses"
            value={`${(player.wins || 0).toLocaleString()} / ${(player.losses || 0).toLocaleString()} (${wlRatio})`}
          />
        </div>
        <SubHeader title="Capture Points" />
        <div className="divide-y divide-slate-800/50">
          <StatRow label="Captured CP" value={(player.captures || 0).toLocaleString()} />
          <StatRow label="Capture Assist" value={(player.captureassists || 0).toLocaleString()} />
          <StatRow label="Defended CP" value={(player.defends || 0).toLocaleString()} />
        </div>
        <SubHeader title="Teamwork" />
        <div className="divide-y divide-slate-800/50">
          <StatRow label="Kill Assist" value={(player.killassists || 0).toLocaleString()} />
          <StatRow label="Heal" value={(player.heals || 0).toLocaleString()} />
          <StatRow label="Revive" value={(player.revives || 0).toLocaleString()} />
          <StatRow label="Support" value={(player.ammos || 0).toLocaleString()} />
          <StatRow label="Repair" value={(player.repairs || 0).toLocaleString()} />
          <StatRow label="Driver" value={(player.driverspec || 0).toLocaleString()} />
        </div>
      </div>

      {/* Column 3: Combat Profile */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
        <div className="bg-slate-800/80 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white">
          Combat Profile
        </div>
        <div className="divide-y divide-slate-800/50">
          <StatRow label="Accuracy" value={accuracy} />
          <StatRow label="SPM" value={spm} />
          <StatRow label="Suicides" value={(player.suicides || 0).toLocaleString()} />
          <StatRow label="K/D Ratio" value={kd} />
        </div>
        <SubHeader title="Kills" />
        <div className="divide-y divide-slate-800/50">
          <StatRow
            label="Total & Streak"
            value={`${(player.kills || 0).toLocaleString()} / ${(player.killstreak || 0).toLocaleString()}`}
          />
          <StatRow label="Per Minute" value={kpm} />
          <StatRow label="Per Round" value={kpr} />
        </div>
        <SubHeader title="Deaths" />
        <div className="divide-y divide-slate-800/50">
          <StatRow
            label="Total & Streak"
            value={`${(player.deaths || 0).toLocaleString()} / ${(player.deathstreak || 0).toLocaleString()}`}
          />
          <StatRow label="Per Minute" value={dpm} />
          <StatRow label="Per Round" value={dpr} />
        </div>
      </div>
    </section>
  );
}
