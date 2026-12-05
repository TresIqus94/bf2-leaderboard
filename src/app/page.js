import Link from 'next/link';
import pool from '../lib/db';
import { RANKS, formatPlaytime } from '../lib/bf2-constants';
import { SITE_CONFIG } from '../lib/site-config';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const instant = false;

export const metadata = {
  title: `${SITE_CONFIG.title} | Global Leaderboard`,
};

export default async function LeaderboardPage({ searchParams }) {
  const startTime = performance.now();
  const params = await searchParams;
  const search = params?.q?.trim() || '';
  const allowedSorts = ['score', 'kills', 'wins', 'time'];
  const sort = allowedSorts.includes(params?.sort) ? params.sort : 'score';
  const page = Math.max(1, parseInt(params?.page || '1', 10) || 1);
  const limit = SITE_CONFIG.playersPerPage;
  const offset = (page - 1) * limit;

  let whereClause = 'WHERE 1=1';
  const values = [];

  if (search) {
    whereClause += ' AND (name LIKE ? OR id = ?)';
    values.push(`%${search}%`, search);
  }

  const [[countRow], [players]] = await Promise.all([
    pool.query(`SELECT COUNT(*) AS total FROM player ${whereClause}`, values),
    pool.query(
      `SELECT id, name, rank, score, kills, deaths, wins, losses, time, country
       FROM player ${whereClause}
       ORDER BY ${sort} DESC, id ASC
       LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    ),
  ]);

  const totalPlayers = countRow.at(0)?.total || 0;
  const totalPages = Math.max(1, Math.ceil(totalPlayers / limit));

  const buildPageHref = (targetPage) => {
    const query = new URLSearchParams();
    if (sort !== 'score') query.set('sort', sort);
    if (search) query.set('q', search);
    if (targetPage > 1) query.set('page', String(targetPage));
    const qs = query.toString();
    return qs ? `/?${qs}` : '/';
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pb-8 flex flex-col justify-between">
      <div>
        <Navbar />

        <div className="w-full px-4 sm:px-6 lg:px-10">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-white">Global Leaderboard</h1>
              <p className="text-slate-400 text-sm">
                {SITE_CONFIG.subtitle} • {totalPlayers.toLocaleString()} Ranked Soldiers
              </p>
            </div>

            <form method="GET" className="flex gap-2 w-full md:w-auto">
              <input
                type="text"
                name="q"
                defaultValue={search}
                placeholder="Search Soldier or PID..."
                className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm w-full md:w-64 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded text-sm shrink-0"
              >
                Search
              </button>
            </form>
          </header>

          <div className="overflow-x-auto bg-slate-900 border border-slate-800 rounded-lg shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase text-slate-400 bg-slate-900/80">
                  <th className="py-3 px-3 sm:px-4">#</th>
                  <th className="py-3 px-3 sm:px-4">Soldier</th>
                  <th className="py-3 px-3 sm:px-4">Rank</th>
                  <th className="py-3 px-3 sm:px-4">
                    <Link href="?sort=score" className="hover:text-amber-400">Score</Link>
                  </th>
                  <th className="py-3 px-3 sm:px-4 hidden sm:table-cell">
                    <Link href="?sort=kills" className="hover:text-amber-400">Kills</Link>
                  </th>
                  <th className="py-3 px-3 sm:px-4 hidden md:table-cell">K/D</th>
                  <th className="py-3 px-3 sm:px-4 hidden md:table-cell">
                    <Link href="?sort=wins" className="hover:text-amber-400">Wins</Link>
                  </th>
                  <th className="py-3 px-3 sm:px-4 hidden lg:table-cell">
                    <Link href="?sort=time" className="hover:text-amber-400">Time</Link>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {players.map((p, idx) => {
                  const kd = p.deaths > 0 ? (p.kills / p.deaths).toFixed(2) : p.kills.toFixed(2);
                  const rankPos = offset + idx + 1;
                  return (
                    <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-3 sm:px-4 font-mono text-slate-400 whitespace-nowrap">
                        {rankPos}
                      </td>
                      <td className="py-3 px-3 sm:px-4 font-semibold">
                        <Link href={`/player/${p.id}`} className="text-amber-400 hover:underline">
                          {p.name}
                        </Link>
                        <div className="text-[11px] font-mono text-slate-400 sm:hidden mt-0.5">
                          {p.kills.toLocaleString()} K • {kd} K/D • {p.wins}W
                        </div>
                      </td>
                      <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <img
                            src={`/game-images/ranks/rank_${p.rank}.png`}
                            alt={RANKS[p.rank] || 'Rank'}
                            className="w-5 h-5 shrink-0 object-contain"
                          />
                          <span className="text-slate-300 hidden sm:inline">
                            {RANKS[p.rank] || `Rank ${p.rank}`}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-3 sm:px-4 font-mono font-bold text-white whitespace-nowrap">
                        {p.score.toLocaleString()}
                      </td>
                      <td className="py-3 px-3 sm:px-4 font-mono hidden sm:table-cell whitespace-nowrap">
                        {p.kills.toLocaleString()}
                      </td>
                      <td className="py-3 px-3 sm:px-4 font-mono hidden md:table-cell whitespace-nowrap">
                        {kd}
                      </td>
                      <td className="py-3 px-3 sm:px-4 font-mono hidden md:table-cell whitespace-nowrap">
                        {p.wins.toLocaleString()}
                      </td>
                      <td className="py-3 px-3 sm:px-4 font-mono text-slate-400 hidden lg:table-cell whitespace-nowrap">
                        {formatPlaytime(p.time)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 text-sm">
            <span className="text-slate-400 font-mono text-xs">
              Page {page} of {totalPages}
            </span>

            <div className="flex items-center gap-2">
              {page > 1 ? (
                <Link
                  href={buildPageHref(page - 1)}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-700 px-4 py-2 rounded font-semibold text-slate-200"
                >
                  ← Previous
                </Link>
              ) : (
                <span className="bg-slate-900/40 border border-slate-800 px-4 py-2 rounded font-semibold text-slate-600 cursor-not-allowed">
                  ← Previous
                </span>
              )}

              {page < totalPages ? (
                <Link
                  href={buildPageHref(page + 1)}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-700 px-4 py-2 rounded font-semibold text-slate-200"
                >
                  Next →
                </Link>
              ) : (
                <span className="bg-slate-900/40 border border-slate-800 px-4 py-2 rounded font-semibold text-slate-600 cursor-not-allowed">
                  Next →
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer startTime={startTime} />
    </main>
  );
}
