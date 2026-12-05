import { WEAPON_UNLOCKS } from '../lib/bf2-unlocks';

export default function UnlocksSection({ unlocks, unlockConfig }) {
  const mode = unlockConfig?.gameUnlocks ?? 0;
  const allUnlocked = mode === 1;
  const allLocked = mode === 2;
  const unlockedSet = new Set();

  if (!allUnlocked && !allLocked) {
    for (const row of unlocks || []) {
      const unlockId = Number(row.kit ?? row.unlock);
      const isUnlocked = row.state === 's' || row.state === 1 || row.state === '1';
      if (isUnlocked && !Number.isNaN(unlockId)) {
        unlockedSet.add(unlockId);
      }
    }
  }

  const unlockedCount = allUnlocked
    ? WEAPON_UNLOCKS.length
    : allLocked
    ? 0
    : unlockedSet.size;

  const statusText = unlockConfig?.label
    ? ` • ${unlockConfig.label}`
    : allUnlocked
    ? ' • All Unlocked'
    : allLocked
    ? ' • All Locked'
    : '';

  return (
    <section id="unlocks" className="scroll-mt-16 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
      <div className="bg-slate-800/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-400">
        Weapon Unlocks ({unlockedCount} / {WEAPON_UNLOCKS.length}
        {mode !== 0 ? statusText : ''})
      </div>

      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-3">
        {WEAPON_UNLOCKS.map((item) => {
          const isUnlocked = !allLocked && (allUnlocked || unlockedSet.has(item.id));
          const spriteSheet = isUnlocked
            ? '/game-images/sprites/weapons_1.png'
            : '/game-images/sprites/weapons_0.png';

          return (
            <div
              key={item.id}
              className="bg-slate-950/80 border border-slate-800 hover:border-amber-400 rounded p-2.5 flex flex-col items-center justify-between text-center transition-colors"
            >
              <div
                className={`text-[11px] font-bold mb-1.5 ${
                  isUnlocked ? 'text-amber-400' : 'text-slate-400/70'
                }`}
              >
                {isUnlocked ? 'Unlocked' : 'Locked'}
              </div>

              <div
                className="w-full max-w-[128px] h-[32px] bg-no-repeat shrink-0 my-1"
                style={{
                  backgroundImage: `url(${spriteSheet})`,
                  backgroundPosition: `center ${item.y}px`,
                }}
              />

              <div className="mt-1.5">
                <div className="text-[11px] font-semibold text-slate-200 leading-tight">
                  {item.name}
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                  {item.kit} • {item.tier}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
