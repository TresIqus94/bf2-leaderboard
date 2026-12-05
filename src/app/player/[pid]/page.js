import Link from 'next/link';
import { notFound } from 'next/navigation';
import pool from '../../../lib/db';
import { RANKS, KIT_LABELS, VEHICLE_LABELS, formatPlaytime } from '../../../lib/bf2-constants';
import { SITE_CONFIG } from '../../../lib/site-config';
import { getAspUnlockConfig } from '../../../lib/asp-config';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import ProfileSectionNav from '../../../components/ProfileSectionNav';
import RankProgress from '../../../components/RankProgress';
import PlayerSummaryGrid from '../../../components/PlayerSummaryGrid';
import StatCategoryTable from '../../../components/StatCategoryTable';
import WeaponsTable from '../../../components/WeaponsTable';
import VictimsEnemiesSection from '../../../components/VictimsEnemiesSection';
import AwardsSection from '../../../components/AwardsSection';
import UnlocksSection from '../../../components/UnlocksSection';
import SignatureBannerCard from '../../../components/SignatureBannerCard';

export const instant = false;

export async function generateMetadata({ params }) {
  const { pid } = await params;
  const [[player]] = await pool.query('SELECT name, rank, score FROM player WHERE id = ?', [pid]);

  if (!player) {
    return {
      title: `Soldier Not Found | ${SITE_CONFIG.title}`,
    };
  }

  const rankName = RANKS[player.rank] || 'Soldier';
  const rankIconUrl = `/game-images/ranks/rank_${player.rank}.png`;

  return {
    title: `${player.name} | ${SITE_CONFIG.title}`,
    description: `${rankName} ${player.name} — Global Score: ${(player.score || 0).toLocaleString()}`,
    icons: {
      icon: [{ url: rankIconUrl, type: 'image/png' }],
      shortcut: rankIconUrl,
      apple: rankIconUrl,
    },
  };
}

export default async function PlayerProfilePage({ params }) {
  const startTime = performance.now();
  const { pid } = await params;

  const [
    unlockConfig,
    [[player]],
    [[weapons]],
    [[kits]],
    [[vehicles]],
    [victimRows],
    [enemyRows],
    [awardRows],
    [unlockRows],
  ] = await Promise.all([
    getAspUnlockConfig(),
    pool.query('SELECT * FROM player WHERE id = ?', [pid]),
    pool.query('SELECT * FROM weapons WHERE id = ?', [pid]),
    pool.query('SELECT * FROM kits WHERE id = ?', [pid]),
    pool.query('SELECT * FROM vehicles WHERE id = ?', [pid]),
    pool.query(
      `SELECT k.victim AS pid, k.count, p.name, p.rank
       FROM kills k
       LEFT JOIN player p ON p.id = k.victim
       WHERE k.attacker = ?
       ORDER BY k.count DESC
       LIMIT 10`,
      [pid]
    ),
    pool.query(
      `SELECT k.attacker AS pid, k.count, p.name, p.rank
       FROM kills k
       LEFT JOIN player p ON p.id = k.attacker
       WHERE k.victim = ?
       ORDER BY k.count DESC
       LIMIT 10`,
      [pid]
    ),
    pool.query('SELECT awd, level, earned FROM awards WHERE id = ?', [pid]),
    pool.query('SELECT * FROM unlocks WHERE id = ?', [pid]),
  ]);

  if (!player) notFound();

  const kd = player.deaths > 0 ? (player.kills / player.deaths).toFixed(2) : player.kills.toFixed(2);
  const spm = player.time > 0 ? (player.score / (player.time / 60)).toFixed(2) : '0.00';

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pb-8 flex flex-col justify-between overflow-x-clip">
      <div>
        <Navbar />

        <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
          <Link href="/" className="text-sm text-amber-400 hover:underline inline-block">
            ← Back to Leaderboard
          </Link>

          <ProfileSectionNav />

          {/* 2-Column Overview & Rank Progress Row */}
          <div id="overview" className="scroll-mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <section className="bg-slate-900 border border-slate-800 rounded-lg p-6 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={`/game-images/ranks/rank_${player.rank}.png`}
                  alt={RANKS[player.rank]}
                  className="w-12 h-12 shrink-0"
                />
                <div>
                  <h1 className="text-2xl font-bold text-white">{player.name}</h1>
                  <p className="text-amber-400 text-sm">{RANKS[player.rank]} • PID: {player.id}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center w-full xl:w-auto">
                <div className="bg-slate-950 px-3 py-2 rounded border border-slate-800">
                  <div className="text-[11px] text-slate-400">GLOBAL SCORE</div>
                  <div className="text-base font-bold text-amber-400">{player.score.toLocaleString()}</div>
                </div>
                <div className="bg-slate-950 px-3 py-2 rounded border border-slate-800">
                  <div className="text-[11px] text-slate-400">K/D RATIO</div>
                  <div className="text-base font-bold">{kd}</div>
                </div>
                <div className="bg-slate-950 px-3 py-2 rounded border border-slate-800">
                  <div className="text-[11px] text-slate-400">SCORE / MIN</div>
                  <div className="text-base font-bold">{spm}</div>
                </div>
                <div className="bg-slate-950 px-3 py-2 rounded border border-slate-800">
                  <div className="text-[11px] text-slate-400">TIME PLAYED</div>
                  <div className="text-base font-bold">{formatPlaytime(player.time)}</div>
                </div>
              </div>
            </section>

            <RankProgress rank={player.rank} score={player.score} />
          </div>

          <div id="summary" className="scroll-mt-16">
            <PlayerSummaryGrid player={player} weapons={weapons || {}} />
          </div>

          <div id="equipment" className="scroll-mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="min-w-0">
              <StatCategoryTable title="Kit Statistics" labels={KIT_LABELS} data={kits || {}} />
            </div>
            <div className="min-w-0">
              <StatCategoryTable title="Vehicle Statistics" labels={VEHICLE_LABELS} data={vehicles || {}} />
            </div>
          </div>

          <div id="weapons" className="scroll-mt-16 min-w-0">
            <WeaponsTable weapons={weapons || {}} />
          </div>

          <VictimsEnemiesSection victims={victimRows} enemies={enemyRows} />

          <UnlocksSection unlocks={unlockRows} unlockConfig={unlockConfig} />

          <AwardsSection awards={awardRows} />

          <SignatureBannerCard pid={player.id} playerName={player.name} />
        </div>
      </div>

      <Footer startTime={startTime} />
    </main>
  );
}
