import { useEffect, useRef, useState } from 'react';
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
import { BlogPage } from './components/BlogPage';
import { Footer7 } from '@/components/ui/footer-7';
import { BLOG_POSTS } from './data/blogPosts';

const SITE_URL = 'https://automationnormie.vercel.app';
const HOME_TITLE = 'Automation Normie | AI Automation & Digital Solutions Agency';
const HOME_DESC =
  'We build WhatsApp AI agents, voice calling workflows, multi-agent systems, CRM automation, and custom websites around real business operations.';

function updateMeta(title: string, description: string, canonicalPath: string) {
  document.title = title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute('href', `${SITE_URL}${canonicalPath}`);
}

export function App() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useLenisGsap(progressBarRef);
  const [selectedTopic, setSelectedTopic] = useState('General Discovery Call');
  const [pathname, setPathname] = useState(() => window.location.pathname || '/');

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');
  const blogSlug = pathname.startsWith('/blog/') ? pathname.replace(/^\/blog\//, '').replace(/\/$/, '') : undefined;

  useEffect(() => {
    if (!isBlog) {
      updateMeta(HOME_TITLE, HOME_DESC, '/');
      return;
    }
    const post = blogSlug ? BLOG_POSTS.find((p) => p.slug === blogSlug) : undefined;
    if (post) {
      updateMeta(`${post.title} | Automation Normie`, post.metaDescription, `/blog/${post.slug}`);
    } else {
      updateMeta(
        'Blog & Automation Guides | Automation Normie',
        'Practical guides on WhatsApp AI assistants, voice calling workflows, multi-agent systems, CRM integrations, and scoping automation projects.',
        '/blog'
      );
    }
  }, [isBlog, blogSlug]);

  const handleNavigate = (href: string, topic?: string) => {
    if (topic) {
      setSelectedTopic(topic);
    }

    // Blog route navigation (/blog or /blog/:slug)
    if (href === '/blog' || href.startsWith('/blog/')) {
      if (window.location.pathname !== href) {
        window.history.pushState({}, '', href);
      }
      setPathname(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Anchor navigation (supports clicking #services or /#contact while on /blog)
    const hash = href.startsWith('/#') ? href.slice(1) : href;
    if (isBlog && (hash.startsWith('#') || href === '/')) {
      window.history.pushState({}, '', '/');
      setPathname('/');
      window.setTimeout(() => {
        if (hash === '#top' || href === '/') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          scrollTo(hash);
        }
      }, 60);
      return;
    }

    scrollTo(hash);
  };

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    if (isBlog) {
      window.history.pushState({}, '', '/');
      setPathname('/');
      window.setTimeout(() => scrollTo('#contact'), 60);
    } else {
      scrollTo('#contact');
    }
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
        {isBlog ? (
          <BlogPage slug={blogSlug} onNavigate={handleNavigate} />
        ) : (
          <>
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
          </>
        )}
      </main>

      <Footer7 onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
