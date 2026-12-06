import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FixedContactBar } from './components/FixedContactBar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { AboutPage } from './components/AboutPage';
import { LearnPage } from './components/LearnPage';
import { ContactPage } from './components/ContactPage';
import { ARTICLES_DATA, PageRoute, PROJECTS_DATA } from './data/siteData';

interface RouteState {
  route: PageRoute;
  itemId?: string;
}

function parseHashToRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { route: 'home' };
  const [segment, id] = raw.split('/');
  const validRoutes: PageRoute[] = [
    'home',
    'services',
    'projects',
    'before-after',
    'about',
    'learn',
    'contact',
    'project-detail',
    'article-detail',
  ];
  if (validRoutes.includes(segment as PageRoute)) {
    return { route: segment as PageRoute, itemId: id };
  }
  return { route: 'home' };
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>(() => parseHashToRoute());
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const base = 'آتلیه معماری و ساخت راویس';
    const titles: Record<string, string> = {
      home: `${base} | طراحی، اجرا و بازسازی لوکس ساختمان`,
      services: `خدمات | ${base}`,
      projects: `پروژه‌ها | ${base}`,
      'before-after': `قبل و بعد از بازسازی | ${base}`,
      about: `درباره ما | ${base}`,
      learn: `بیشتر بدانید | ${base}`,
      contact: `تماس و درخواست مشاوره | ${base}`,
    };
    let title = titles[routeState.route];
    if (routeState.route === 'project-detail') {
      const p = PROJECTS_DATA.find((x) => x.id === routeState.itemId) || PROJECTS_DATA[0];
      title = `${p.title} | ${base}`;
    } else if (routeState.route === 'article-detail') {
      const a = ARTICLES_DATA.find((x) => x.id === routeState.itemId) || ARTICLES_DATA[0];
      title = `${a.title} | ${base}`;
    }
    document.title = title ?? base;
  }, [routeState]);

  const navigate = (route: PageRoute, id?: string) => {
    const nextHash = route === 'home' ? '#/' : id ? `#/${route}/${id}` : `#/${route}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRouteState({ route, itemId: id });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (routeState.route) {
      case 'home':
        return (
          <>
            <HeroSection onNavigate={navigate} />
            <IntroSection onNavigate={navigate} />
            <ServicesSection onNavigate={navigate} />
            <BeforeAfterSection onNavigate={navigate} />
            <PortfolioSection onNavigate={navigate} />
            <WhyChooseUsSection />

            {/* Final Home Consultation Strip */}
            <section className="bg-white py-20 sm:py-24">
              <div className="max-w-[1440px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="space-y-2 max-w-xl">
                  <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
                    آغاز همکاری
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-medium text-[#141413]">
                    برای طراحی یا بازسازی پروژه خود آماده گفتگو هستید؟
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="min-h-[48px] px-8 py-3 bg-[#141413] text-white text-sm font-medium hover:bg-[#9C7E54] transition-colors duration-200 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>درخواست مشاوره تخصصی</span>
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            </section>
          </>
        );

      case 'services':
        return (
          <div className="pt-16">
            <ServicesSection onNavigate={navigate} showAllDetails />
            <WhyChooseUsSection />
          </div>
        );

      case 'projects':
        return <PortfolioSection onNavigate={navigate} isFullPage />;

      case 'project-detail': {
        const project =
          PROJECTS_DATA.find((p) => p.id === routeState.itemId) || PROJECTS_DATA[0];
        return <ProjectDetailPage project={project} onNavigate={navigate} />;
      }

      case 'before-after':
        return (
          <div className="pt-16">
            <BeforeAfterSection onNavigate={navigate} showPageHeader />
          </div>
        );

      case 'about':
        return <AboutPage onNavigate={navigate} />;

      case 'learn':
        return <LearnPage onNavigate={navigate} />;

      case 'article-detail': {
        const article =
          ARTICLES_DATA.find((a) => a.id === routeState.itemId) || ARTICLES_DATA[0];
        return <LearnPage onNavigate={navigate} selectedArticle={article} />;
      }

      case 'contact':
        return <ContactPage />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141413]">
      <Header
        currentRoute={routeState.route}
        onNavigate={navigate}
        isScrolled={isScrolled}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />
      <FixedContactBar />
    </div>
  );
}
