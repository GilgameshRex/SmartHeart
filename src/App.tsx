import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import CatalogSection from './components/CatalogSection';
import ElifeRobotAssistant from './components/ElifeRobotAssistant';
import ErrorBoundary from './components/ErrorBoundary';
import FontSizeSlider from './components/FontSizeSlider';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LanguageSwitcher from './components/LanguageSwitcher';
import LifeQuizSection from './components/LifeQuizSection';
import OmoJourneySection from './components/OmoJourneySection';
import PricingCalculatorSection from './components/PricingCalculatorSection';
import SmartPlannerSection, { PlannerAddOnChoice } from './components/SmartPlannerSection';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { getPageItems, PackageKey, PageId, QuizState } from './data/smartHeartData';

const VALID_PAGES = new Set<PageId>(['home', 'journey', 'quiz', 'planner', 'pricing', 'catalog']);

const PAGE_BAR_THEMES: Record<Exclude<PageId, 'home'>, string> = {
  journey: 'bg-[#102329] border-teal-900/60',
  quiz: 'bg-[#1C1A17] border-amber-900/50',
  planner: 'bg-[#131C2B] border-slate-700/70',
  pricing: 'bg-[#111E1A] border-emerald-900/50',
  catalog: 'bg-[#161829] border-indigo-900/50',
};

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '') as PageId;
  return VALID_PAGES.has(raw) ? raw : 'home';
}

function AppShell() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const pageItems = getPageItems(lang);

  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [fontSize, setFontSize] = useState(16);
  const isLargeFont = fontSize >= 18;

  const [plannerExternalConfig, setPlannerExternalConfig] = useState<{
    packageKey: PackageKey;
    quiz: QuizState;
    version: number;
  }>({
    packageKey: 'elder',
    quiz: {
      homeType: 'two_room',
      household: 'with_elder',
      techComfort: 'beginner',
      budget: 'standard',
      scenarios: ['elder'],
    },
    version: 0,
  });

  const [syncedPricing, setSyncedPricing] = useState<{
    deviceCount: number;
    hardwareSubtotal: number;
    addOnChoice: PlannerAddOnChoice;
    version: number;
  }>({
    deviceCount: 7,
    hardwareSubtotal: 29400,
    addOnChoice: 'lighting_elder',
    version: 0,
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${fontSize}px`;
    if (isLargeFont) {
      root.classList.add('senior-mode');
    } else {
      root.classList.remove('senior-mode');
    }
  }, [fontSize, isLargeFont]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash = `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleApplyQuizToPlanner = (quiz: QuizState, recommendedPackage: PackageKey) => {
    setPlannerExternalConfig((prev) => ({
      packageKey: recommendedPackage,
      quiz,
      version: prev.version + 1,
    }));
    navigateTo('planner');
  };

  const handleSyncPlannerToPricing = (
    deviceCount: number,
    hardwareSubtotal: number,
    addOnChoice: PlannerAddOnChoice
  ) => {
    setSyncedPricing((prev) => ({
      deviceCount,
      hardwareSubtotal,
      addOnChoice,
      version: prev.version + 1,
    }));
    navigateTo('pricing');
  };

  const handleSelectCatalogPackage = (recommendedPackage: PackageKey) => {
    setPlannerExternalConfig((prev) => ({
      ...prev,
      packageKey: recommendedPackage,
      version: prev.version + 1,
    }));
    navigateTo('planner');
  };

  const currentPageMeta = pageItems.find((p) => p.id === activePage) ?? pageItems[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#111B24] text-slate-100">
      <Header activePage={activePage} onNavigate={navigateTo} />

      <main className="flex-1 flex flex-col">
        {activePage !== 'home' && (
          <div className={`border-b ${PAGE_BAR_THEMES[activePage]} text-slate-200`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="btn-float inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700 hover:border-[#2DD4BF] text-slate-100 font-medium cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  {isEn ? 'Back to Home' : '返回首頁'}
                </button>
                <span aria-hidden="true" className="text-slate-500">
                  /
                </span>
                <span className="font-semibold text-[#5EEAD4]">{currentPageMeta.label}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <LanguageSwitcher />
                <FontSizeSlider fontSize={fontSize} onChangeFontSize={setFontSize} />
              </div>
            </div>
          </div>
        )}

        <div className="flex-1">
          {activePage === 'home' && (
            <HeroSection
              fontSize={fontSize}
              onChangeFontSize={setFontSize}
              onNavigate={navigateTo}
            />
          )}

          {activePage === 'journey' && (
            <OmoJourneySection seniorMode={isLargeFont} onNavigate={navigateTo} />
          )}

          {activePage === 'quiz' && (
            <LifeQuizSection
              fontSize={fontSize}
              onApplyToPlanner={handleApplyQuizToPlanner}
            />
          )}

          {activePage === 'planner' && (
            <SmartPlannerSection
              seniorMode={isLargeFont}
              externalConfig={plannerExternalConfig}
              onSyncToPricing={handleSyncPlannerToPricing}
            />
          )}

          {activePage === 'pricing' && (
            <PricingCalculatorSection
              seniorMode={isLargeFont}
              syncedPricing={syncedPricing}
              onNavigate={navigateTo}
            />
          )}

          {activePage === 'catalog' && (
            <CatalogSection
              seniorMode={isLargeFont}
              onSelectForPlanner={handleSelectCatalogPackage}
              onNavigate={navigateTo}
            />
          )}
        </div>
      </main>

      <Footer activePage={activePage} onNavigate={navigateTo} />

      <ElifeRobotAssistant
        activePage={activePage}
        seniorMode={isLargeFont}
        onNavigate={navigateTo}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </ErrorBoundary>
  );
}
