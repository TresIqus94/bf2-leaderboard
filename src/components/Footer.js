import { SITE_CONFIG } from '../lib/site-config';

export default function Footer({ startTime }) {
  const elapsedSeconds = startTime
    ? ((performance.now() - startTime) / 1000).toFixed(4)
    : '0.0010';

  return (
    <footer className="w-full px-4 sm:px-6 lg:px-10 mt-10 pt-4 border-t border-slate-800 text-xs font-mono text-slate-400 flex flex-col sm:flex-row justify-between items-center gap-2">
      <span>{SITE_CONFIG.title} • Battlefield 2 Statistics</span>
      <span>Page generated in {elapsedSeconds} seconds.</span>
    </footer>
  );
}
