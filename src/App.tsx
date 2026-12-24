import { useRef, useState } from 'react';
import { useLenisGsap } from './hooks/useLenisGsap';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Header } from './components/Header';
import { SyntraHero } from '@/components/ui/syntra-hero';
import { PLATFORM_LOGOS } from './components/PlatformLogos';
import { LogoLoop } from './components/motion/MotionPrimitives';
import { ScrollStorySection } from './components/ScrollStorySection';
import { ServicesSection } from './components/ServicesSection';
import { WorkflowDemoSection } from './components/WorkflowDemoSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { TrustSection } from './components/TrustSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer7 } from '@/components/ui/footer-7';

export function App() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useLenisGsap(progressBarRef);
  const [selectedTopic, setSelectedTopic] = useState('General Discovery Call');

  const handleNavigate = (href: string, topic?: string) => {
    if (topic) {
      setSelectedTopic(topic);
    }
    scrollTo(href);
  };

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    scrollTo('#contact');
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-surface"
      >
        Skip to main content
      </a>

      <ScrollProgressBar ref={progressBarRef} />
      <Header onNavigate={handleNavigate} />

      <main id="main-content">
        <SyntraHero onNavigate={handleNavigate} />
        <div className="border-t border-border-subtle bg-canvas py-9">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <LogoLoop
              items={PLATFORM_LOGOS}
              label="Platforms, CRMs & automation tools we connect"
            />
          </div>
        </div>
        <ScrollStorySection />
        <ServicesSection onSelectTopic={handleSelectTopic} />
        <WorkflowDemoSection />
        <IndustriesSection onSelectTopic={handleSelectTopic} />
        <ProcessSection />
        <PricingSection onSelectTopic={handleSelectTopic} />
        <TrustSection />
        <FaqSection />
        <ContactSection selectedTopic={selectedTopic} />
      </main>

      <Footer7 onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
