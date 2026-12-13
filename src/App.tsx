import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LifeQuizSection from './components/LifeQuizSection';
import OmoJourneySection from './components/OmoJourneySection';
import PricingCalculatorSection from './components/PricingCalculatorSection';
import SmartPlannerSection, { PlannerSubscriptionChoice } from './components/SmartPlannerSection';
import { PackageKey, QuizState } from './data/smartHeartData';

export default function App() {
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
    subChoice: PlannerSubscriptionChoice;
    version: number;
  }>({
    deviceCount: 7,
    hardwareSubtotal: 25660,
    subChoice: 'basic_monthly',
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

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyQuizToPlanner = (quiz: QuizState, recommendedPackage: PackageKey) => {
    setPlannerExternalConfig((prev) => ({
      packageKey: recommendedPackage,
      quiz,
      version: prev.version + 1,
    }));
    scrollToSection('planner');
  };

  const handleSyncPlannerToPricing = (
    deviceCount: number,
    hardwareSubtotal: number,
    subChoice: PlannerSubscriptionChoice
  ) => {
    setSyncedPricing((prev) => ({
      deviceCount,
      hardwareSubtotal,
      subChoice,
      version: prev.version + 1,
    }));
    scrollToSection('pricing');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#111B24] text-slate-100">
      <Header onJumpToBooking={() => scrollToSection('quiz')} />

      <main className="flex-1">
        <HeroSection
          fontSize={fontSize}
          onChangeFontSize={setFontSize}
          onStartQuiz={() => scrollToSection('quiz')}
        />

        <OmoJourneySection seniorMode={isLargeFont} />

        <LifeQuizSection
          fontSize={fontSize}
          onChangeFontSize={setFontSize}
          onApplyToPlanner={handleApplyQuizToPlanner}
        />

        <SmartPlannerSection
          seniorMode={isLargeFont}
          externalConfig={plannerExternalConfig}
          onSyncToPricing={handleSyncPlannerToPricing}
        />

        <PricingCalculatorSection
          seniorMode={isLargeFont}
          syncedPricing={syncedPricing}
        />
      </main>

      <Footer />
    </div>
  );
}
