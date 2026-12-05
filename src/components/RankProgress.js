import { RANKS, RANK_REQUIREMENTS } from '../lib/bf2-constants';

export default function RankProgress({ rank, score }) {
  const nextRankId = rank + 1;
  const nextRankName = RANKS[nextRankId];

  if (!nextRankName) {
    return (
      <section className="h-full bg-slate-900 border border-slate-800 rounded-lg p-6 flex flex-col justify-center">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-amber-400 uppercase tracking-wider">
            Maximum Rank Achieved
          </span>
          <span className="text-xs font-mono text-slate-400">
            {score.toLocaleString()} Global Score
          </span>
        </div>
      </section>
    );
  }

  const nextReq = RANK_REQUIREMENTS[nextRankId]?.score || 0;
  const nextNote = RANK_REQUIREMENTS[nextRankId]?.note || '';

  const pointsNeeded = Math.max(0, nextReq - score);
  const pct =
    nextReq <= 0
      ? 100
      : Math.min(100, Math.max(0, Math.round((score / nextReq) * 100)));

  return (
    <section className="h-full bg-slate-900 border border-slate-800 rounded-lg p-6 flex flex-col justify-between gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <img
            src={`/game-images/ranks/rank_${nextRankId}.png`}
            alt={nextRankName}
            className="w-8 h-8 shrink-0"
          />
          <div>
            <div className="text-xs text-slate-400 uppercase">Next Promotion</div>
            <div className="text-base font-bold text-white">{nextRankName}</div>
          </div>
        </div>

        <div className="sm:text-right">
          <div className="text-sm font-mono font-bold text-amber-400">
            {pointsNeeded > 0
              ? `${pointsNeeded.toLocaleString()} pts needed`
              : 'Score Requirement Met'}
          </div>
          <div className="text-xs text-slate-400">{nextNote}</div>
        </div>
      </div>

      <div>
        <div className="w-full bg-slate-950 border border-slate-800 rounded-full h-4 overflow-hidden">
          <div
            className="bg-amber-500 h-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex justify-between text-xs font-mono text-slate-400 mt-2">
          <span>{score.toLocaleString()} pts</span>
          <span>{pct}%</span>
          <span>{nextReq.toLocaleString()} pts</span>
        </div>
      </div>
    </section>
  );
}
