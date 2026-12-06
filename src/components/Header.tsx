import React, { useEffect, useMemo, useState } from 'react';
import { Menu, Search, X, ArrowUpLeft } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './SocialIcons';
import { getWhatsAppUrl, MEDIA_ASSETS, siteConfig } from '../config/siteConfig';
import { ARTICLES_DATA, NAV_ITEMS, PageRoute, PROJECTS_DATA, SERVICES_DATA } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, id?: string) => void;
  isScrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  isScrolled,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredPreview, setHoveredPreview] = useState<string>(MEDIA_ASSETS.heroPoster);

  const isTransparent = currentRoute === 'home' && !isScrolled && !drawerOpen;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (drawerOpen || searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, searchOpen]);

  const handleLinkClick = (route: PageRoute, id?: string) => {
    setDrawerOpen(false);
    setSearchOpen(false);
    onNavigate(route, id);
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { projects: [], services: [], articles: [] };
    return {
      projects: PROJECTS_DATA.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      ),
      services: SERVICES_DATA.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q)
      ),
      articles: ARTICLES_DATA.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ),
    };
  }, [searchQuery]);

  const navPreviewMap: Record<string, string> = {
    home: MEDIA_ASSETS.heroPoster,
    services: MEDIA_ASSETS.introDetail,
    projects: MEDIA_ASSETS.heroPoster,
    'before-after': MEDIA_ASSETS.afterInterior,
    about: MEDIA_ASSETS.introDetail,
    learn: MEDIA_ASSETS.afterFacade,
    contact: MEDIA_ASSETS.afterFacade,
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-black/55 to-transparent text-white border-b border-white/10'
            : 'bg-white/95 backdrop-blur-md text-[#141413] border-b border-[#141413]/10'
        }`}
      >
        {/* Prada-inspired 3-zone symmetric layout */}
        <div
          dir="ltr"
          className="max-w-[1440px] mx-auto px-4 sm:px-8 h-14 md:h-[72px] grid grid-cols-3 items-center gap-4"
        >
          {/* Physical Left Zone: Hamburger Menu + Menu Label + Search */}
          <div className="flex items-center justify-start gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="باز کردن منوی اصلی"
              aria-expanded={drawerOpen}
              className="inline-flex items-center gap-2.5 min-h-[40px] px-1.5 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
              <span className="hidden sm:inline">منو</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="جستجو در وب‌سایت"
              className="inline-flex items-center justify-center w-10 h-10 hover:opacity-75 transition-opacity cursor-pointer shrink-0"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center Zone: Brand Logo & Name */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              aria-label="بازگشت به صفحه اصلی"
              className="cursor-pointer py-1 px-2 hover:opacity-85 transition-opacity"
              dir="rtl"
            >
              <BrandLogo variant={isTransparent ? 'light' : 'dark'} />
            </button>
          </div>

          {/* Physical Right Zone: Contact Us + WhatsApp */}
          <div className="flex items-center justify-end gap-3 sm:gap-5" dir="rtl">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 py-2 px-1 border-b transition-colors cursor-pointer ${
                currentRoute === 'contact'
                  ? 'border-[#9C7E54]'
                  : 'border-transparent hover:border-current'
              }`}
            >
              تماس با ما
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="گفت‌وگو در واتساپ"
              className="inline-flex items-center justify-center w-10 h-10 hover:text-[#9C7E54] transition-colors shrink-0"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </header>

      {/* Editorial Fullscreen Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#141413] text-white flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="منوی ناوبری اصلی"
        >
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 h-16 md:h-[72px] flex items-center justify-between border-b border-white/10">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="بستن منو"
              className="inline-flex items-center gap-2 min-h-[44px] px-2 text-sm text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
              <span>بستن</span>
            </button>
            <BrandLogo variant="light" />
            <a
              href={siteConfig.phoneHref}
              className="text-xs sm:text-sm text-white/80 hover:text-white whitespace-nowrap hidden sm:inline"
            >
              {siteConfig.phoneDisplay}
            </a>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-full">
              <nav className="lg:col-span-7 flex flex-col gap-3 sm:gap-4" aria-label="لینک‌های صفحات">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = currentRoute === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLinkClick(item.id)}
                      onMouseEnter={() => setHoveredPreview(navPreviewMap[item.id])}
                      className={`group flex items-baseline justify-between py-3 border-b border-white/10 text-right transition-colors cursor-pointer ${
                        isActive ? 'text-[#B59467]' : 'text-white hover:text-[#B59467]'
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-xs text-white/40 tabular-nums font-editorial">
                          0{idx + 1}
                        </span>
                        <span className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight">
                          {item.label}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-2 text-xs text-white/40 group-hover:text-[#B59467] transition-colors">
                        <span className="hidden sm:inline font-editorial tracking-widest uppercase" dir="ltr">
                          {item.enLabel}
                        </span>
                        <ArrowUpLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="hidden lg:flex lg:col-span-5 flex-col gap-6">
                <div className="aspect-[4/3] w-full overflow-hidden bg-white/5 border border-white/10">
                  <ResilientImage
                    src={hoveredPreview}
                    alt="پیش‌نمایش معماری راویس"
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-white/60 border-t border-white/10 pt-4">
                  <span>{siteConfig.officeAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="جستجو در خدمات، پروژه‌ها و مقالات"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white text-[#141413] border border-[#141413]/15 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#141413]/15 pb-4">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-5 h-5 text-[#5C5954] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در خدمات، پروژه‌ها یا مقالات معماری..."
                  className="w-full bg-transparent text-base sm:text-lg focus:outline-none placeholder:text-[#5C5954]/60"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="بستن جستجو"
                className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F7F5F2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 max-h-[55vh] overflow-y-auto space-y-6">
              {!searchQuery.trim() ? (
                <div className="space-y-3">
                  <p className="text-xs text-[#5C5954]">دسترسی سریع:</p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleLinkClick('before-after')}
                      className="text-sm px-4 py-2 border border-[#141413]/15 hover:border-[#141413] transition-colors cursor-pointer"
                    >
                      مقایسه قبل و بعد
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('projects')}
                      className="text-sm px-4 py-2 border border-[#141413]/15 hover:border-[#141413] transition-colors cursor-pointer"
                    >
                      گالری پروژه‌ها
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('services')}
                      className="text-sm px-4 py-2 border border-[#141413]/15 hover:border-[#141413] transition-colors cursor-pointer"
                    >
                      خدمات ساخت و بازسازی
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {searchResults.projects.length === 0 &&
                  searchResults.services.length === 0 &&
                  searchResults.articles.length === 0 ? (
                    <p className="text-sm text-[#5C5954] py-4">
                      نتیجه‌ای برای «{searchQuery}» یافت نشد. عبارت دیگری را امتحان کنید.
                    </p>
                  ) : (
                    <>
                      {searchResults.projects.length > 0 && (
                        <div>
                          <p className="text-xs text-[#5C5954] mb-2">پروژه‌ها</p>
                          <div className="divide-y divide-[#141413]/10">
                            {searchResults.projects.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => handleLinkClick('project-detail', p.id)}
                                className="w-full py-3 flex items-center justify-between text-right hover:text-[#9C7E54] transition-colors cursor-pointer"
                              >
                                <span className="text-sm font-medium">{p.title}</span>
                                <span className="text-xs text-[#5C5954]">{p.category}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {searchResults.services.length > 0 && (
                        <div>
                          <p className="text-xs text-[#5C5954] mb-2">خدمات</p>
                          <div className="divide-y divide-[#141413]/10">
                            {searchResults.services.map((s) => (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => handleLinkClick('services')}
                                className="w-full py-3 flex items-center justify-between text-right hover:text-[#9C7E54] transition-colors cursor-pointer"
                              >
                                <span className="text-sm font-medium">{s.title}</span>
                                <span className="text-xs text-[#5C5954]">خدمات</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {searchResults.articles.length > 0 && (
                        <div>
                          <p className="text-xs text-[#5C5954] mb-2">مقالات</p>
                          <div className="divide-y divide-[#141413]/10">
                            {searchResults.articles.map((a) => (
                              <button
                                key={a.id}
                                type="button"
                                onClick={() => handleLinkClick('article-detail', a.id)}
                                className="w-full py-3 flex items-center justify-between text-right hover:text-[#9C7E54] transition-colors cursor-pointer"
                              >
                                <span className="text-sm font-medium">{a.title}</span>
                                <span className="text-xs text-[#5C5954]">{a.category}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
