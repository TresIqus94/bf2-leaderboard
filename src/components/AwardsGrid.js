import { AWARDS, BADGE_LEVELS } from '../lib/bf2-constants';

export default function AwardsGrid({ awards }) {
  return (
    <section className="bg-slate-900 border border-slate-800 rounded-lg p-6">
      <h2 className="text-lg font-bold mb-4 text-amber-400">
        Awards Earned ({awards.length})
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {awards.map((award) => {
          const awdStr = String(award.awd);
          const isBadge = awdStr.startsWith('1');
          const isRibbon = awdStr.startsWith('3');
          const title = AWARDS[award.awd] || `Award #${award.awd}`;
          const tier = isBadge ? BADGE_LEVELS[award.level] || '' : '';
          const iconFile = isBadge ? `${award.awd}_${award.level}.png` : `${award.awd}.png`;

          // Give Ribbons wider container space and Medals taller space
          const sizeClass = isRibbon
            ? 'w-20 h-10'
            : isBadge
            ? 'w-12 h-12'
            : 'w-12 h-16';

          return (
            <div
              key={`${award.awd}-${award.level}`}
              className="bg-slate-950 border border-slate-800 rounded p-3 flex flex-col items-center justify-between text-center"
            >
              <div className="h-16 flex items-center justify-center mb-2">
                <img
                  src={`/game-images/awards/${iconFile}`}
                  alt={title}
                  className={`${sizeClass} object-contain`}
                />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-200 leading-tight block">
                  {tier ? `${tier} ` : ''}{title}
                </span>
                {!isBadge && award.level > 1 && (
                  <span className="text-[11px] font-mono text-amber-400 mt-1 block">
                    ×{award.level}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
