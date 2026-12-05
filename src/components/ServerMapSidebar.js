const GAME_MODES = {
  gpm_cq: 'Conquest',
  gpm_coop: 'Co-op',
  gpm_sl: 'Supply Line',
  gpm_ti: 'Titan',
  sp1: 'Singleplayer',
  sp2: 'Singleplayer',
  sp3: 'Singleplayer',
};

export default function ServerMapSidebar({ info }) {
  const raw = info?.raw || {};
  const mapName = info?.map || 'Wake Island 2007';
  const mapKey = mapName
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/\s+/g, '_');

  const mapImgSrc = `/game-images/levels/${mapKey}.png`;
  const modeKey = (raw.gametype || 'gpm_cq').toLowerCase();
  const modeLabel = GAME_MODES[modeKey] || raw.gametype || 'Conquest';
  const sponsorLogo = raw.bf2_sponsorlogo_url || raw.bf2_communitylogo_url || '';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex flex-col">
      <div className="bg-slate-800/70 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-400">
        {mapName}
      </div>

      {/* Taller square-proportioned map preview matching classic BF2s Clone */}
      <div className="w-full flex-1 bg-slate-950 border-b border-slate-800 min-h-[260px]">
        <img
          src={mapImgSrc}
          alt={mapName}
          className="w-full h-full max-h-72 object-cover block"
        />
      </div>

      <div className="p-4 space-y-4">
        <div>
          <div className="text-xs font-bold uppercase text-amber-400 mb-2">Map Settings</div>
          <table className="w-full text-xs border border-slate-800">
            <tbody className="divide-y divide-slate-800">
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-300 bg-slate-950/50">Game Mode</td>
                <td className="py-2 px-3 font-mono text-slate-200">{modeLabel}</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-300 bg-slate-950/50">Map Size</td>
                <td className="py-2 px-3 font-mono text-slate-200">{raw.bf2_mapsize || '64'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {sponsorLogo && (
          <div>
            <div className="text-xs font-bold uppercase text-amber-400 mb-2">Server Graphic</div>
            <img
              src={sponsorLogo}
              alt="Server Banner"
              className="w-full rounded border border-slate-800 bg-slate-950"
            />
          </div>
        )}
      </div>
    </div>
  );
}
