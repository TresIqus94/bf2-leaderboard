'use client';

const SECTIONS = [
  { id: 'overview', label: 'Overview', mobileLabel: 'Overview', visibility: 'all' },
  { id: 'summary', label: 'Profile Summary', mobileLabel: 'Summary', visibility: 'all' },
  { id: 'equipment', label: 'Kits & Vehicles', mobileLabel: 'Kits & Vehicles', visibility: 'all' },
  { id: 'weapons', label: 'Weapons', mobileLabel: 'Weapons', visibility: 'all' },
  { id: 'rivals', label: 'Victims & Enemies', mobileLabel: 'Rivals', visibility: 'all' },
  { id: 'unlocks', label: 'Weapon Unlocks', mobileLabel: 'Unlocks', visibility: 'all' },
  { id: 'awards', label: 'Awards', mobileLabel: 'Awards', visibility: 'desktop-only' },
  { id: 'badges', label: 'Badges', mobileLabel: 'Badges', visibility: 'mobile-only' },
  { id: 'medals', label: 'Medals', mobileLabel: 'Medals', visibility: 'mobile-only' },
  { id: 'ribbons', label: 'Ribbons', mobileLabel: 'Ribbons', visibility: 'mobile-only' },
  { id: 'signature', label: 'Signature', mobileLabel: 'Signature', visibility: 'all' },
];

export default function ProfileSectionNav() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sticky top-2 z-40 bg-slate-800/95 backdrop-blur border border-slate-700 rounded-lg p-2 shadow-2xl">
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 hidden lg:inline shrink-0">
          Jump to:
        </span>

        {SECTIONS.map((sec) => {
          const visibilityClass =
            sec.visibility === 'desktop-only'
              ? 'hidden lg:inline-block'
              : sec.visibility === 'mobile-only'
              ? 'lg:hidden'
              : '';

          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => scrollToSection(e, sec.id)}
              className={`${visibilityClass} px-2.5 sm:px-3 py-1 sm:py-1.5 rounded text-[11px] sm:text-xs font-semibold whitespace-nowrap bg-slate-900/90 hover:bg-amber-500 text-slate-200 hover:text-slate-950 border border-slate-700/80 transition-colors`}
            >
              <span className="sm:hidden">{sec.mobileLabel}</span>
              <span className="hidden sm:inline">{sec.label}</span>
            </a>
          );
        })}

        <button
          type="button"
          onClick={(e) => scrollToSection(e, 'top')}
          className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded text-[11px] sm:text-xs font-bold whitespace-nowrap bg-slate-950 hover:bg-slate-700 text-amber-400 border border-slate-700 transition-colors sm:ml-auto"
        >
          ↑ Top
        </button>
      </div>
    </div>
  );
}
