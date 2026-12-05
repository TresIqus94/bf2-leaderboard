'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const isServersPage = pathname?.startsWith('/servers');

  return (
    <div className="mb-6">
      {/* Main Chill Vibez Network Header (matching Hub classes) */}
      <header className="site-header">
        <div className="header-inner">
          <a href="https://chillvibez.net" className="brand-logo">
            CHILL VIBEZ <span className="brand-tag">BF2</span>
          </a>

          <nav className="quick-nav">
            <a href="https://chillvibez.net">Home</a>
            <Link href="/" className="active">
              Stats
            </Link>
            <a href="https://chillvibez.net/bans">Bans</a>
            <a href="https://forums.chillvibez.net">Forums</a>
            <a href="https://chillvibez.net/setup">BF2Hub</a>
          </nav>
        </div>
      </header>

      {/* Stats & Servers Subnav */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 lg:px-10 py-2.5 shadow-md">
        <div className="w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold">
            <Link
              href="/"
              className={`px-3 py-1 rounded transition-colors ${
                !isServersPage
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-200 hover:text-amber-400 hover:bg-slate-800/60'
              }`}
            >
              Leaderboard
            </Link>
            <Link
              href="/servers"
              className={`px-3 py-1 rounded transition-colors ${
                isServersPage
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-200 hover:text-amber-400 hover:bg-slate-800/60'
              }`}
            >
              Server Status
            </Link>
          </div>

          <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
            stats.chillvibez.net
          </span>
        </div>
      </div>
    </div>
  );
}
