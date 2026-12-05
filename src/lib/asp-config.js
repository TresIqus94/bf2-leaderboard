import { SITE_CONFIG } from './site-config';

export async function getAspUnlockConfig() {
  const apiUrl = process.env.ASP_API_URL;

  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, {
        cache: 'no-store',
        signal: AbortSignal.timeout(1500),
      });

      if (res.ok) {
        const data = await res.json();
        const modeNum = Number(data.gameUnlocks ?? data.game_unlocks);

        if (!Number.isNaN(modeNum)) {
          return {
            gameUnlocks: modeNum,
            label: data.label || null,
            bonusBadgeLevel: Number(data.bonusBadgeLevel || 0),
            bonusMinRank: Number(data.bonusMinRank || 0),
          };
        }
      }
    } catch {
      // Fall back to site-config if ASP endpoint is unreachable
    }
  }

  const fallbackMode = SITE_CONFIG.allWeaponsUnlocked ? 1 : 0;
  return {
    gameUnlocks: fallbackMode,
    label: fallbackMode === 1 ? 'All Unlocked' : null,
    bonusBadgeLevel: 0,
    bonusMinRank: 0,
  };
}
