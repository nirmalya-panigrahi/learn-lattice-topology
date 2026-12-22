import {PanelLeftClose, PanelLeftOpen} from 'lucide-react';
import {useEffect} from 'react';
import {getTheoremTabLabel} from '../data/mathTabLabels';
import type {SectionGroup} from '../types/curriculum';
import {MathText} from './MathTex';

interface SideNavProps {
  open: boolean;
  sections: SectionGroup[];
  activeTheoremId: string | null;
  onToggle: () => void;
  onCloseMobile: () => void;
  onSelectTheorem: (theoremId: string) => void;
  onGoHome: () => void;
}

export function SideNav({
  open,
  sections,
  activeTheoremId,
  onToggle,
  onCloseMobile,
  onSelectTheorem,
  onGoHome,
}: SideNavProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open && window.innerWidth < 1024) {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCloseMobile]);

  const areas = [
    {
      label: '01 · Topology & Matching',
      groups: sections.filter((s) => s.navGroup === 'topology' || s.navGroup === 'matching'),
    },
    {
      label: '02 · Lattice Geometry',
      groups: sections.filter(
        (s) => s.navGroup === 'packing' || s.navGroup === 'convexity' || s.navGroup === 'geometry',
      ),
    },
  ];

  const handleSelect = (theoremId: string) => {
    onSelectTheorem(theoremId);
    if (window.innerWidth < 1024) {
      onCloseMobile();
    }
  };

  const handleHome = () => {
    onGoHome();
    if (window.innerWidth < 1024) {
      onCloseMobile();
    }
  };

  return (
    <>
      {/* Minimal floating reopen toggle when collapsed */}
      {!open && (
        <button
          type="button"
          onClick={onToggle}
          aria-label="Open navigation"
          aria-expanded="false"
          className="fixed top-4 left-4 z-40 p-2.5 bg-white border border-slate-200 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-50 shadow-xs transition-colors cursor-pointer"
        >
          <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      {/* Mobile backdrop overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/20 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Collapsible left side nav */}
      {open && (
        <aside
          aria-label="Side navigation"
          className="fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 bg-white border-r border-slate-200 flex flex-col"
        >
          <div className="px-4 py-4 border-b border-slate-100 flex items-center justify-between gap-2">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleHome();
              }}
              className="font-[var(--font-display)] text-base font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            >
              Lemma & Lattice
            </a>
            <button
              type="button"
              onClick={onToggle}
              aria-label="Collapse navigation"
              aria-expanded="true"
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
            >
              <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            <button
              type="button"
              onClick={handleHome}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                activeTheoremId === null
                  ? 'bg-blue-50 text-blue-800 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              Overview
            </button>

            {areas.map((area) => (
              <div key={area.label} className="space-y-3">
                <div className="px-3 text-xs font-semibold text-slate-500">
                  {area.label}
                </div>
                {area.groups.map((section) => (
                  <div key={section.id} className="space-y-1">
                    <ul className="space-y-0.5">
                      {section.theorems.map((item) => {
                        const isActive = item.id === activeTheoremId;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleSelect(item.id)}
                              className={`w-full text-left px-3 py-1.5 rounded-lg text-[13px] transition-colors flex items-baseline gap-2.5 cursor-pointer ${
                                isActive
                                  ? 'bg-blue-50 text-blue-800 font-semibold'
                                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                              }`}
                            >
                              <span className="font-mono text-[11px] tabular-nums text-slate-400 shrink-0">
                                {String(item.index).padStart(2, '0')}
                              </span>
                              <span className="leading-snug truncate">
                                <MathText text={getTheoremTabLabel(item.id, item.shortTitle)} />
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </nav>
        </aside>
      )}
    </>
  );
}
