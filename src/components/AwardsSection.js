import { BADGES, MEDALS, RIBBONS } from '../lib/bf2-awards';

const TIERS = ['Not Earned', 'Basic', 'Veteran', 'Expert'];

function formatAwardDate(timestamp) {
  if (!timestamp) return '';
  const num = Number(timestamp);
  const date = !Number.isNaN(num) && num > 0 ? new Date(num * 1000) : new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function AwardCard({ item, record, type, tooltipAlign = 'center' }) {
  const isBadge = type === 'badge';
  const isRibbon = type === 'ribbon';
  const level = record ? (isBadge ? Math.min(3, Math.max(1, record.level)) : 1) : 0;

  const spritePrefix = isBadge ? 'a1' : type === 'medal' ? 'a2' : 'a3';
  const spriteSheet = `/game-images/sprites/sprites_${spritePrefix}${level}.png`;
  const dateStr = formatAwardDate(record?.earned);

  const statusText = isBadge
    ? TIERS[level]
    : record
    ? !isRibbon && record.level > 1
      ? `Earned ×${record.level}`
      : 'Earned'
    : 'Not Earned';

  const boxSizeClass = isRibbon ? 'w-[64px] h-[24px] my-3' : 'w-[64px] h-[64px]';

  const alignClass =
    tooltipAlign === 'left'
      ? 'left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0'
      : tooltipAlign === 'right'
      ? 'left-1/2 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-0'
      : 'left-1/2 -translate-x-1/2';

  return (
    <div className="group relative bg-slate-950/80 border border-slate-800 hover:border-amber-400 rounded p-2 flex flex-col items-center justify-between text-center min-w-0">
      <div className={`text-[10px] font-bold mb-1 ${level > 0 ? 'text-amber-400' : 'text-slate-400/70'}`}>
        {statusText}
      </div>

      <div
        className={`${boxSizeClass} bg-no-repeat shrink-0`}
        style={{
          backgroundImage: `url(${spriteSheet})`,
          backgroundPosition: `0px ${item.y}px`,
        }}
      />

      <div className="mt-1 w-full">
        <div className="text-[11px] font-semibold text-slate-200 leading-tight truncate" title={item.name}>
          {item.name}
        </div>
        <div className="text-[9px] font-mono text-slate-400 mt-0.5 min-h-[13px]">
          {dateStr || '-'}
        </div>
      </div>

      {/* Hover Tooltip */}
      <div
        className={`hidden group-hover:block pointer-events-none absolute bottom-full ${alignClass} mb-2 w-60 bg-slate-800 border border-amber-400 rounded-lg p-3 shadow-2xl z-50 text-left`}
      >
        <div className="text-xs font-bold text-amber-400 border-b border-slate-700 pb-1 mb-1.5">
          {item.name} {isBadge ? 'Badge' : type === 'medal' ? 'Medal' : ''}
        </div>

        {isBadge ? (
          <div className="space-y-1.5 text-[11px]">
            {['Basic', 'Veteran', 'Expert'].map((stageName, sIdx) => (
              <div key={stageName} className={level > sIdx ? 'text-slate-100' : 'text-slate-300/80'}>
                <span className="font-bold text-amber-400">{stageName}:</span> {item.req[sIdx]}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[11px] text-slate-200">{item.req}</p>
        )}

        <div className="text-[10px] text-slate-400 italic mt-2 pt-1 border-t border-slate-700">
          (IAR = in a round, means: one single game)
        </div>
      </div>
    </div>
  );
}

export default function AwardsSection({ awards }) {
  const earnedMap = new Map();
  for (const row of awards || []) {
    const existing = earnedMap.get(row.awd);
    if (!existing || row.level > existing.level) {
      earnedMap.set(row.awd, row);
    }
  }

  return (
    <div id="awards" className="scroll-mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      {/* Column 1: Badges */}
      <section
        id="badges"
        className="scroll-mt-16 min-w-0 bg-slate-900 border border-slate-800 rounded-lg overflow-visible"
      >
        <div className="bg-slate-800/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-400 rounded-t-lg">
          Badges ({BADGES.filter((b) => earnedMap.has(b.id)).length} / {BADGES.length})
        </div>
        <div className="p-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {BADGES.map((badge) => (
            <AwardCard
              key={badge.id}
              item={badge}
              record={earnedMap.get(badge.id)}
              type="badge"
              tooltipAlign="left"
            />
          ))}
        </div>
      </section>

      {/* Column 2: Medals */}
      <section
        id="medals"
        className="scroll-mt-16 min-w-0 bg-slate-900 border border-slate-800 rounded-lg overflow-visible"
      >
        <div className="bg-slate-800/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-400 rounded-t-lg">
          Medals ({MEDALS.filter((m) => earnedMap.has(m.id)).length} / {MEDALS.length})
        </div>
        <div className="p-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {MEDALS.map((medal) => (
            <AwardCard
              key={medal.id}
              item={medal}
              record={earnedMap.get(medal.id)}
              type="medal"
              tooltipAlign="center"
            />
          ))}
        </div>
      </section>

      {/* Column 3: Ribbons */}
      <section
        id="ribbons"
        className="scroll-mt-16 min-w-0 bg-slate-900 border border-slate-800 rounded-lg overflow-visible"
      >
        <div className="bg-slate-800/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-400 rounded-t-lg">
          Ribbons ({RIBBONS.filter((r) => earnedMap.has(r.id)).length} / {RIBBONS.length})
        </div>
        <div className="p-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {RIBBONS.map((ribbon) => (
            <AwardCard
              key={ribbon.id}
              item={ribbon}
              record={earnedMap.get(ribbon.id)}
              type="ribbon"
              tooltipAlign="right"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
