import { lazy, Suspense, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Footer } from './components/layout/Footer';
import { ParticleBackground } from './components/ui/ParticleBackground';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { Hero } from './components/sections/Hero';
import { AIAssistant } from './components/ai/AIAssistant';
import { CardSkeleton } from './components/ui/Skeleton';
import { useTheme } from './hooks/useTheme';

const TimelineSection = lazy(() => import('./components/sections/TimelineSection').then((m) => ({ default: m.TimelineSection })));
const MythsSection = lazy(() => import('./components/sections/MythsSection').then((m) => ({ default: m.MythsSection })));
const ChecklistSection = lazy(() => import('./components/sections/ChecklistSection').then((m) => ({ default: m.ChecklistSection })));
const QuizSection = lazy(() => import('./components/sections/QuizSection').then((m) => ({ default: m.QuizSection })));
const ReadinessSection = lazy(() => import('./components/sections/ReadinessSection').then((m) => ({ default: m.ReadinessSection })));
const StatsSection = lazy(() => import('./components/sections/StatsSection').then((m) => ({ default: m.StatsSection })));
const PollingStationSection = lazy(() => import('./components/sections/PollingStationSection').then((m) => ({ default: m.PollingStationSection })));
const AuthSection = lazy(() => import('./components/auth/AuthSection').then((m) => ({ default: m.AuthSection })));

function SectionLoader() {
  return (
    <div className="section-padding flex items-center justify-center">
      <div className="w-full max-w-4xl space-y-4">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}

function App() {
  const { theme } = useTheme();

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-navy-950 text-slate-200' : 'bg-slate-50 text-slate-800'}`}>
      <ParticleBackground />
      <ScrollProgress />
      <Navbar />

      <main>
        <ErrorBoundary>
          <Hero />
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<SectionLoader />}>
            <TimelineSection />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<SectionLoader />}>
            <MythsSection />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<SectionLoader />}>
            <ChecklistSection />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<SectionLoader />}>
            <QuizSection />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<SectionLoader />}>
            <ReadinessSection />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<SectionLoader />}>
            <StatsSection />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<SectionLoader />}>
            <PollingStationSection />
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<SectionLoader />}>
            <AuthSection />
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}

export default App;
