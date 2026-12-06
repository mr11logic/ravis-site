import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageRoute, SERVICES_DATA } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onNavigate: (route: PageRoute, id?: string) => void;
  showAllDetails?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onNavigate,
  showAllDetails = false,
}) => {
  return (
    <section className="bg-[#F7F5F2] py-20 sm:py-28 border-b border-[#141413]/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#141413]/10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
              دامنه خدمات تخصصی
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#141413]">
              راهکارهای جامع معماری، ساخت و بازسازی
            </h2>
          </div>

          {!showAllDetails && (
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-medium text-[#141413] border-b border-[#141413] pb-1 hover:text-[#9C7E54] hover:border-[#9C7E54] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>مشاهده جزئیات تمام خدمات</span>
              <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
            </button>
          )}
        </div>

        {/* 8 Services Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between bg-white border border-[#141413]/10 overflow-hidden transition-colors duration-200 hover:border-[#9C7E54]/60"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE8E1]">
                  <ResilientImage
                    src={service.image}
                    alt={service.title}
                    fallbackTitle={service.title}
                    className={`w-full h-full object-cover ${service.imageCropClass} transition-transform duration-700 group-hover:scale-105`}
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#5C5954]">
                    <span className="tabular-nums font-editorial text-sm text-[#9C7E54]">
                      {service.index}
                    </span>
                    <span>خدمات مهندسی و معماری</span>
                  </div>

                  <h3 className="text-lg font-medium text-[#141413] leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#5C5954] leading-relaxed">
                    {showAllDetails ? service.fullDescription : service.shortDescription}
                  </p>

                  {showAllDetails && (
                    <ul className="pt-3 border-t border-[#141413]/10 space-y-1.5 text-xs text-[#141413]/80">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#9C7E54] mt-0.5">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(showAllDetails ? 'contact' : 'services')}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#141413] group-hover:text-[#9C7E54] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{showAllDetails ? 'درخواست مشاوره این خدمت' : 'اطلاعات بیشتر'}</span>
                  <ArrowLeft
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    strokeWidth={1.6}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
