import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { NAV_ITEMS, PageRoute, SERVICES_DATA } from '../data/siteData';

interface FooterProps {
  onNavigate: (route: PageRoute, id?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#141413] text-white pt-16 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer inline-block"
            >
              <BrandLogo variant="light" />
            </button>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {siteConfig.companyTagline}. طراحی و اجرای پروژه‌های ساختمانی، نوسازی و معماری داخلی با تکیه بر اصالت مصالح و دقت مهندسی.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساپ"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/80 hover:border-[#9C7E54] hover:text-[#B59467] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/80 hover:border-[#9C7E54] hover:text-[#B59467] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.phoneHref}
                aria-label="تماس تلفنی"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/80 hover:border-[#9C7E54] hover:text-[#B59467] transition-colors"
              >
                <Phone className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-medium text-white">دسترسی سریع</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#B59467] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-medium text-white">خدمات تخصصی</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="hover:text-[#B59467] transition-colors cursor-pointer text-right"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-medium text-white">اطلاعات تماس</h3>
            <ul className="space-y-3.5 text-sm text-white/70 leading-relaxed">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B59467] mt-1 shrink-0" />
                <a href={siteConfig.phoneHref} className="hover:text-white transition-colors tabular-nums">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#B59467] mt-1 shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors" dir="ltr">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B59467] mt-1 shrink-0" />
                <span>{siteConfig.officeAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>{siteConfig.copyrightNotice}</p>
          <p className="font-editorial tracking-widest uppercase" dir="ltr">
            {siteConfig.companyNameEn} ARCHITECTURE &amp; CONSTRUCTION
          </p>
        </div>
      </div>
    </footer>
  );
};
