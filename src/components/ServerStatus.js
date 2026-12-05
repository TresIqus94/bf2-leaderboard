import { GameDig } from 'gamedig';

export default async function ServerStatus() {
  const host = process.env.BF2_SERVER_IP || '127.0.0.1';
  const port = Number(process.env.BF2_QUERY_PORT || 29900);

  let server = null;

  try {
    server = await GameDig.query({
      type: 'battlefield2',
      host,
      port,
      socketTimeout: 2000,
      attemptTimeout: 2500,
    });
  } catch {
    server = null;
  }

  if (!server) {
    return (
      <section className="bg-slate-900 border border-slate-800 rounded-lg p-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
          <div>
            <div className="text-sm font-bold text-slate-200">BF2 Game Server Offline</div>
            <div className="text-xs text-slate-400">
              Unable to reach {host}:{port}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const players = server.players || [];
  const connectAddr = server.connect || `${host}:16567`;

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-lg p-5 mb-6 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-3 h-3 rounded-full bg-emerald-400 mt-1.5 animate-pulse shrink-0" />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-bold text-white">{server.name}</h2>
              <span className="text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">
                ONLINE
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              IP: <span className="text-slate-200">{connectAddr}</span> • Map:{' '}
              <span className="text-amber-400 uppercase">{server.map}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded px-4 py-2 text-center">
            <div className="text-[11px] text-slate-400 uppercase">Players</div>
            <div className="text-lg font-mono font-bold text-amber-400">
              {players.length} / {server.maxplayers}
            </div>
          </div>
        </div>
      </div>

      {players.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-800/80">
          <div className="text-xs text-slate-400 uppercase mb-2">Active Soldiers</div>
          <div className="flex flex-wrap gap-2">
            {players.map((p, idx) => (
              <span
                key={`${p.name}-${idx}`}
                className="text-xs bg-slate-950 border border-slate-800 px-2.5 py-1 rounded font-mono text-slate-200"
              >
                {p.name}{' '}
                {typeof p.raw?.score === 'number' && (
                  <span className="text-amber-400">({p.raw.score})</span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
