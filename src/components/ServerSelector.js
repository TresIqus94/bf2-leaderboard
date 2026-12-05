import Link from 'next/link';

export default function ServerSelector({ servers, activeId }) {
  if (servers.length <= 1) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 flex flex-wrap gap-2">
      {servers.map((srv) => (
        <Link
          key={srv.id}
          href={`/servers?id=${srv.id}`}
          className={`px-4 py-2 rounded text-sm font-semibold flex items-center gap-2 transition-colors ${
            srv.id === activeId
              ? 'bg-amber-500 text-slate-950'
              : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              srv.online ? 'bg-emerald-400' : 'bg-red-500'
            }`}
          />
          {srv.data?.name || srv.name}
          {srv.online && (
            <span className="text-xs font-mono opacity-80">
              ({srv.data.players.length}/{srv.data.maxplayers})
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}
