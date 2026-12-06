import React from 'react';
import { Phone } from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

export const FixedContactBar: React.FC = () => {
  return (
    <>
      {/* Desktop Floating Vertical Bar */}
      <aside
        aria-label="دسترسی سریع تماس و شبکه‌های اجتماعی"
        className="hidden md:flex fixed left-6 bottom-8 z-30 flex-col bg-white/95 backdrop-blur-md border border-[#141413]/15 shadow-lg divide-y divide-[#141413]/10"
      >
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="گفت‌وگو در واتساپ"
          title="گفت‌وگو در واتساپ"
          className="group relative w-12 h-12 flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-white transition-colors duration-200"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute left-14 whitespace-nowrap bg-[#141413] text-white text-xs px-3 py-1.5">
            مشاوره در واتساپ
          </span>
        </a>

        <a
          href={siteConfig.phoneHref}
          aria-label="تماس تلفنی"
          title="تماس تلفنی"
          className="group relative w-12 h-12 flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-white transition-colors duration-200"
        >
          <Phone className="w-[18px] h-[18px]" strokeWidth={1.6} />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute left-14 whitespace-nowrap bg-[#141413] text-white text-xs px-3 py-1.5">
            تماس تلفنی مستقیم
          </span>
        </a>

        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="صفحه اینستاگرام"
          title="صفحه اینستاگرام"
          className="group relative w-12 h-12 flex items-center justify-center text-[#141413] hover:bg-[#9C7E54] hover:text-white transition-colors duration-200"
        >
          <InstagramIcon className="w-5 h-5" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute left-14 whitespace-nowrap bg-[#141413] text-white text-xs px-3 py-1.5">
            اینستاگرام راویس
          </span>
        </a>
      </aside>

      {/* Mobile Compact Floating Bottom Bar (<= 48px height, safely within 15% sticky cap) */}
      <nav
        aria-label="نوار تماس سریع موبایل"
        className="md:hidden fixed bottom-3 inset-x-4 z-30 h-12 bg-[#141413]/95 backdrop-blur-md text-white border border-white/15 shadow-xl grid grid-cols-3 divide-x divide-x-reverse divide-white/15"
      >
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-xs font-medium hover:text-[#B59467] transition-colors whitespace-nowrap"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>واتساپ</span>
        </a>

        <a
          href={siteConfig.phoneHref}
          className="flex items-center justify-center gap-2 text-xs font-medium hover:text-[#B59467] transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" strokeWidth={1.7} />
          <span>تماس</span>
        </a>

        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-xs font-medium hover:text-[#B59467] transition-colors whitespace-nowrap"
        >
          <InstagramIcon className="w-4 h-4 shrink-0" />
          <span>اینستاگرام</span>
        </a>
      </nav>
    </>
  );
};
