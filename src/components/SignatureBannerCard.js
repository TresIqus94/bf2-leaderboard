'use client';

import { useState, useEffect } from 'react';

export default function SignatureBannerCard({ pid, playerName }) {
  const [origin, setOrigin] = useState('https://chillvibez.net');
  const [cacheBust, setCacheBust] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
      setCacheBust(`?v=${Date.now()}`);
    }
  }, []);

  const sigUrl = `${origin}/api/sig/${pid}`;
  const profileUrl = `${origin}/player/${pid}`;
  const bbCode = `[url=${profileUrl}][img]${sigUrl}[/img][/url]`;
  const markdownCode = `[![${playerName} BF2 Stats](${sigUrl})](${profileUrl})`;

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="signature"
      className="scroll-mt-16 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden"
    >
      <div className="bg-slate-800/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-400">
        Player Signature Banner
      </div>

      <div className="p-5 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
        {/* Live Banner Preview */}
        <div className="flex flex-col items-start gap-2 max-w-full">
          <span className="text-xs text-slate-300">
            Live auto-updating forum &amp; website signature for <strong className="text-white">{playerName}</strong>:
          </span>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 max-w-full overflow-x-auto">
            <img
              src={`/api/sig/${pid}${cacheBust}`}
              alt={`${playerName} Signature Banner`}
              width={480}
              height={110}
              className="max-w-full h-auto rounded"
            />
          </div>
        </div>

        {/* One-Click Copy Codes */}
        <div className="w-full xl:flex-1 space-y-3 text-xs">
          {[
            { key: 'direct', label: 'Direct Image URL', value: sigUrl },
            { key: 'bbcode', label: 'Forum BBCode', value: bbCode },
            { key: 'markdown', label: 'Markdown', value: markdownCode },
          ].map((item) => (
            <div key={item.key}>
              <div className="text-[11px] font-bold uppercase text-slate-400 mb-1">
                {item.label}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={item.value}
                  onClick={(e) => e.target.select()}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-1.5 font-mono text-slate-200 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={() => handleCopy(item.key, item.value)}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded shrink-0 transition-colors"
                >
                  {copiedKey === item.key ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
