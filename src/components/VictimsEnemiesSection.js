import Link from 'next/link';
import { RANKS } from '../lib/bf2-constants';

function SoldierBadge({ soldier }) {
  const displayName = soldier.name || `PID ${soldier.pid}`;

  return (
    <Link
      href={`/player/${soldier.pid}`}
      className="inline-flex items-center gap-1.5 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-amber-400 rounded px-2.5 py-1 text-xs transition-colors"
    >
      {soldier.rank !== null && soldier.rank !== undefined && (
        <img
          src={`/game-images/ranks/rank_${soldier.rank}.png`}
          alt={RANKS[soldier.rank] || 'Rank'}
          className="w-4 h-4 shrink-0 object-contain"
        />
      )}
      <span className="font-semibold text-amber-400">{displayName}</span>
      <span className="font-mono text-slate-300">({Number(soldier.count).toLocaleString()})</span>
    </Link>
  );
}

export default function VictimsEnemiesSection({ victims = [], enemies = [] }) {
  const topVictim = victims.at(0);
  const moreVictims = victims.slice(1, 10);

  const worstEnemy = enemies.at(0);
  const moreEnemies = enemies.slice(1, 10);

  return (
    <section
      id="rivals"
      className="scroll-mt-16 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden"
    >
      <div className="bg-slate-800/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-400">
        Favorite Victims &amp; Worst Enemies
      </div>

      <div className="divide-y divide-slate-800/80 text-xs">
        {/* Row 1: Favorite Victim */}
        <div className="grid grid-cols-1 sm:grid-cols-4">
          <div className="py-3 px-4 font-bold text-slate-200 bg-slate-950/40 sm:border-r border-slate-800/80 flex items-center">
            Favorite Victim
            <br className="hidden sm:inline" /> (Kills to)
          </div>
          <div className="py-3 px-4 sm:col-span-3 flex items-center text-slate-300">
            {topVictim ? (
              <SoldierBadge soldier={topVictim} />
            ) : (
              <span>You are no one&apos;s worst enemy. Go bully someone.</span>
            )}
          </div>
        </div>

        {/* Row 2: More Victims (Top 10) */}
        <div className="grid grid-cols-1 sm:grid-cols-4">
          <div className="py-3 px-4 font-bold text-slate-200 bg-slate-950/40 sm:border-r border-slate-800/80 flex items-center">
            More Victims
            <br className="hidden sm:inline" /> (Top 10)
          </div>
          <div className="py-3 px-4 sm:col-span-3 flex flex-wrap items-center gap-2 min-h-[44px]">
            {moreVictims.length > 0 ? (
              moreVictims.map((v) => <SoldierBadge key={v.pid} soldier={v} />)
            ) : (
              <span className="text-slate-400/60">-</span>
            )}
          </div>
        </div>

        {/* Row 3: Worst Enemy */}
        <div className="grid grid-cols-1 sm:grid-cols-4">
          <div className="py-3 px-4 font-bold text-slate-200 bg-slate-950/40 sm:border-r border-slate-800/80 flex items-center">
            Worst Enemy
            <br className="hidden sm:inline" /> (Deaths by)
          </div>
          <div className="py-3 px-4 sm:col-span-3 flex items-center text-slate-300">
            {worstEnemy ? (
              <SoldierBadge soldier={worstEnemy} />
            ) : (
              <span>It seems you are invincible!</span>
            )}
          </div>
        </div>

        {/* Row 4: More Enemies (Top 10) */}
        <div className="grid grid-cols-1 sm:grid-cols-4">
          <div className="py-3 px-4 font-bold text-slate-200 bg-slate-950/40 sm:border-r border-slate-800/80 flex items-center">
            More Enemies
            <br className="hidden sm:inline" /> (Top 10)
          </div>
          <div className="py-3 px-4 sm:col-span-3 flex flex-wrap items-center gap-2 min-h-[44px]">
            {moreEnemies.length > 0 ? (
              moreEnemies.map((e) => <SoldierBadge key={e.pid} soldier={e} />)
            ) : (
              <span className="text-slate-400/60">-</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
