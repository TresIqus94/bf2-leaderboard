import { GameDig } from 'gamedig';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ServerSelector from '../../components/ServerSelector';
import ServerInfoCard from '../../components/ServerInfoCard';
import ServerMapSidebar from '../../components/ServerMapSidebar';
import ServerTeamTable from '../../components/ServerTeamTable';
import { BF2_SERVERS } from '../../lib/servers-config';
import { SITE_CONFIG } from '../../lib/site-config';

export const instant = false;

async function queryServer(srv) {
  try {
    const data = await GameDig.query({
      type: 'battlefield2',
      host: srv.host,
      port: srv.queryPort,
      socketTimeout: 2000,
      attemptTimeout: 2500,
    });
    return { ...srv, online: true, data };
  } catch (err) {
    return { ...srv, online: false, data: null, error: err?.message || 'Timeout' };
  }
}

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const fallbackServer = BF2_SERVERS.at(0);
  const selectedId = params?.id || fallbackServer?.id;
  const target = BF2_SERVERS.find((s) => s.id === selectedId) || fallbackServer;

  if (!target) {
    return {
      title: `${SITE_CONFIG.title} | Server Status`,
    };
  }

  const queried = await queryServer(target);
  const serverTitle = queried.data?.name || target.name || 'Server Status';

  return {
    title: `${SITE_CONFIG.title} | ${serverTitle}}`,
    description: queried.online
      ? `Playing ${queried.data.map} (${queried.data.players.length}/${queried.data.maxplayers} players)`
      : `${serverTitle} is currently offline.`,
  };
}

export default async function ServersPage({ searchParams }) {
  const startTime = performance.now();
  const params = await searchParams;
  const results = await Promise.all(BF2_SERVERS.map(queryServer));

  const fallbackServer = results.at(0);
  const selectedId = params?.id || fallbackServer?.id;
  const active = results.find((s) => s.id === selectedId) || fallbackServer;
  const info = active?.data;
  const raw = info?.raw || {};

  const allPlayers = info?.players || [];
  const team1 = allPlayers
    .filter((p) => String(p.raw?.team) === '1')
    .sort((a, b) => (b.raw?.score || 0) - (a.raw?.score || 0));
  const team2 = allPlayers
    .filter((p) => String(p.raw?.team) !== '1')
    .sort((a, b) => (b.raw?.score || 0) - (a.raw?.score || 0));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pb-8 flex flex-col justify-between">
      <div>
        <Navbar />

        <div className="w-full px-6 lg:px-10 space-y-6">
          <ServerSelector servers={results} activeId={active?.id} />

          {!active?.online ? (
            <section className="bg-slate-900 border border-slate-800 rounded-lg p-8 text-center">
              <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block mb-2" />
              <h1 className="text-xl font-bold text-white">{active?.name || 'BF2 Server'} is Offline</h1>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Unable to reach {active?.host}:{active?.queryPort} ({active?.error})
              </p>
            </section>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-2">
                <h1 className="text-2xl font-extrabold text-white">{info.name}</h1>
                <span className="text-sm font-mono text-amber-400">
                  ({active.host}:{active.gamePort})
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <ServerInfoCard info={info} />
                <ServerMapSidebar info={info} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ServerTeamTable teamKey={raw.bf2_team1 || 'ch'} players={team1} />
                <ServerTeamTable teamKey={raw.bf2_team2 || 'us'} players={team2} />
              </div>
            </>
          )}
        </div>
      </div>

      <Footer startTime={startTime} />
    </main>
  );
}
