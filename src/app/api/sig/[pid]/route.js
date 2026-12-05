import fs from 'fs';
import path from 'path';
import { ImageResponse } from 'next/og';
import pool from '../../../../lib/db';
import { RANKS, RANK_REQUIREMENTS, formatPlaytime } from '../../../../lib/bf2-constants';
import { SITE_CONFIG } from '../../../../lib/site-config';

function getRankIconDataUri(rank) {
  try {
    const filePath = path.join(process.cwd(), 'public', 'game-images', 'ranks', `rank_${rank}.png`);
    if (fs.existsSync(filePath)) {
      const base64 = fs.readFileSync(filePath).toString('base64');
      return `data:image/png;base64,${base64}`;
    }
  } catch {
    // Ignore missing icon
  }
  return null;
}

export async function GET(request, { params }) {
  // Reading request.url forces Next.js to evaluate this route dynamically per request
  const { searchParams } = new URL(request.url);
  void searchParams;

  const { pid } = await params;
  const [[player]] = await pool.query(
    'SELECT id, name, rank, score, kills, deaths, wins, time FROM player WHERE id = ?',
    [pid]
  );

  if (!player) {
    return new Response('Soldier not found', { status: 404 });
  }

  const rankName = RANKS[player.rank] || `Rank ${player.rank}`;
  const rankIcon = getRankIconDataUri(player.rank);
  const kd = player.deaths > 0 ? (player.kills / player.deaths).toFixed(2) : (player.kills || 0).toFixed(2);
  const playtime = formatPlaytime(player.time || 0);

  const nextRankId = player.rank + 1;
  const nextReq = RANK_REQUIREMENTS[nextRankId]?.score || 0;
  const pct =
    !RANKS[nextRankId] || nextReq <= 0
      ? 100
      : Math.min(100, Math.max(0, Math.round((player.score / nextReq) * 100)));

  return new ImageResponse(
    (
      <div
        style={{
          width: '480px',
          height: '110px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#1e1e1c',
          border: '2px solid #4c5039',
          borderRadius: '8px',
          overflow: 'hidden',
          fontFamily: 'sans-serif',
          color: '#f2f1eb',
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#12130f',
            padding: '5px 12px',
            borderBottom: '1px solid #4c5039',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '15px', fontWeight: 800, color: '#ffffff' }}>
              {player.name}
            </span>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#d6cb94' }}>
              • {rankName}
            </span>
          </div>
          <span style={{ fontSize: '10px', fontWeight: 700, color: '#c5ba84', letterSpacing: '0.5px' }}>
            {SITE_CONFIG.title}
          </span>
        </div>

        {/* Middle Stats Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#4c5039',
            padding: '8px 12px',
            flex: 1,
          }}
        >
          {/* Rank Insignia Box */}
          <div
            style={{
              width: '44px',
              height: '44px',
              backgroundColor: '#1e1e1c',
              border: '1px solid #12130f',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {rankIcon ? (
              <img src={rankIcon} width={34} height={34} alt="" />
            ) : (
              <span style={{ fontSize: '12px', color: '#d6cb94' }}>BF2</span>
            )}
          </div>

          {/* 5 Stat Columns */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              ['SCORE', (player.score || 0).toLocaleString(), '#d6cb94'],
              ['KILLS', (player.kills || 0).toLocaleString(), '#ffffff'],
              ['K/D', kd, '#ffffff'],
              ['WINS', (player.wins || 0).toLocaleString(), '#ffffff'],
              ['TIME', playtime, '#e5e3d8'],
            ].map(([label, val, color]) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  backgroundColor: '#1e1e1c',
                  border: '1px solid #12130f',
                  borderRadius: '4px',
                  padding: '4px 9px',
                  minWidth: '64px',
                }}
              >
                <span style={{ fontSize: '9px', color: '#c5ba84', fontWeight: 700 }}>{label}</span>
                <span style={{ fontSize: '13px', color, fontWeight: 800, marginTop: '1px' }}>
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Rank Progress Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#12130f',
            padding: '4px 12px',
          }}
        >
          <span style={{ fontSize: '9px', color: '#c5ba84', fontWeight: 700 }}>
            {RANKS[nextRankId] ? `NEXT: ${RANKS[nextRankId].toUpperCase()}` : 'MAX RANK'}
          </span>
          <div
            style={{
              display: 'flex',
              flex: 1,
              height: '6px',
              backgroundColor: '#1e1e1c',
              borderRadius: '3px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                width: `${pct}%`,
                height: '100%',
                backgroundColor: '#a89c63',
              }}
            />
          </div>
          <span style={{ fontSize: '9px', color: '#d6cb94', fontWeight: 700 }}>{pct}%</span>
        </div>
      </div>
    ),
    {
      width: 480,
      height: 110,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    }
  );
}
