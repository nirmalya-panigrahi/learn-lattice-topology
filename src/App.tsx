import {useEffect, useMemo, useState} from 'react';
import {ConceptPage} from './components/ConceptPage';
import {HeroLanding} from './components/HeroLanding';
import {SideNav} from './components/SideNav';
import {useCurriculum} from './hooks/useCurriculum';

function readHashRoute(): string | null {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'home' || hash === 'overview') return null;
  return hash;
}

export default function App() {
  const {data, loading, error, reload} = useCurriculum();
  const [activeId, setActiveId] = useState<string | null>(() => readHashRoute());
  const [navOpen, setNavOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );

  useEffect(() => {
    const onHashChange = () => {
      setActiveId(readHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (theoremId: string) => {
    setActiveId(theoremId);
    window.history.replaceState(null, '', `#${theoremId}`);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const goHome = () => {
    setActiveId(null);
    window.history.replaceState(null, '', '#home');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const activeIndex = useMemo(() => {
    if (!data || !activeId) return -1;
    return data.theorems.findIndex((t) => t.id === activeId);
  }, [data, activeId]);

  const activeTheorem = data && activeIndex >= 0 ? data.theorems[activeIndex] : null;
  const siblings = useMemo(() => {
    if (!data || !activeTheorem) return [];
    return data.theorems.filter((t) => t.navGroup === activeTheorem.navGroup);
  }, [data, activeTheorem]);

  return (
    <div className="min-h-screen bg-[#fafbfd] text-slate-900 flex">
      {data && (
        <SideNav
          open={navOpen}
          sections={data.sections}
          activeTheoremId={activeTheorem?.id ?? null}
          onToggle={() => setNavOpen((v) => !v)}
          onCloseMobile={() => setNavOpen(false)}
          onSelectTheorem={navigate}
          onGoHome={goHome}
        />
      )}

      <main className={`flex-1 min-w-0 ${!navOpen ? 'pt-12 lg:pt-0' : ''}`}>
        {loading && (
          <div className="max-w-6xl mx-auto px-6 py-24 text-center space-y-3" role="status">
            <div className="w-6 h-6 border-2 border-slate-300 border-t-blue-700 rounded-full animate-spin mx-auto" />
            <p className="text-sm text-slate-600">Loading theorem specifications…</p>
          </div>
        )}

        {!loading && error && (
          <div className="max-w-lg mx-auto px-6 py-20 text-center space-y-4" role="alert">
            <h1 className="font-[var(--font-display)] text-2xl font-semibold text-slate-900">
              Could not load curriculum data
            </h1>
            <p className="text-sm text-slate-600">{error}</p>
            <button
              type="button"
              onClick={reload}
              className="px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Retry loading
            </button>
          </div>
        )}

        {!loading && !error && data && !activeTheorem && (
          <HeroLanding theorems={data.theorems} onSelectTheorem={navigate} />
        )}

        {!loading && !error && data && activeTheorem && (
          <ConceptPage
            theorem={activeTheorem}
            siblings={siblings}
            totalCount={data.theorems.length}
            prevTheorem={activeIndex > 0 ? data.theorems[activeIndex - 1] : null}
            nextTheorem={
              activeIndex < data.theorems.length - 1 ? data.theorems[activeIndex + 1] : null
            }
            onNavigate={navigate}
            onOpenIndex={() => setNavOpen(true)}
          />
        )}
      </main>
    </div>
  );
}
