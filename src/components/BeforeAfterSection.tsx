import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { COMPARISON_PAIRS, PageRoute } from '../data/siteData';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface BeforeAfterSectionProps {
  onNavigate?: (route: PageRoute, id?: string) => void;
  showPageHeader?: boolean;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  onNavigate,
  showPageHeader = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentPair = COMPARISON_PAIRS[activeIndex];

  return (
    <section className="bg-white py-20 sm:py-28 border-b border-[#141413]/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Headline & Description */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
              مقایسه تعاملی قبل و بعد
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#141413]">
              تفاوت را با چشم خود ببینید
            </h2>
            <p className="text-base text-[#5C5954] leading-relaxed">
              از وضعیت اولیه تا نتیجه نهایی؛ کیفیت اجرای ما در هر جزئیات مشخص است.
            </p>
          </div>

          {/* Comparison Switcher Tabs */}
          <div
            role="tablist"
            aria-label="انتخاب پروژه برای مقایسه قبل و بعد"
            className="flex flex-wrap items-center gap-2 bg-[#F7F5F2] p-1.5 border border-[#141413]/10 self-start"
          >
            {COMPARISON_PAIRS.map((pair, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={pair.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#141413] text-white'
                      : 'text-[#5C5954] hover:text-[#141413]'
                  }`}
                >
                  {idx === 0 ? 'بازسازی فضای داخلی' : 'نوسازی نمای ساختمان'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Slider */}
        <BeforeAfterSlider
          key={currentPair.id}
          beforeImage={currentPair.beforeImage}
          afterImage={currentPair.afterImage}
          title={currentPair.title}
        />

        {/* Comparison Editorial Metadata */}
        <div className="mt-8 pt-8 border-t border-[#141413]/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-5 space-y-1.5">
            <h3 className="text-xl font-medium text-[#141413]">{currentPair.title}</h3>
            <p className="text-sm text-[#5C5954]">{currentPair.location}</p>
          </div>

          <div className="md:col-span-5 space-y-2 text-sm text-[#5C5954] leading-relaxed">
            <p>{currentPair.subtitle}</p>
            <p className="text-xs text-[#141413]/80">
              <strong className="font-medium">دامنه عملیات:</strong> {currentPair.scope}
            </p>
          </div>

          {!showPageHeader && onNavigate && (
            <div className="md:col-span-2 flex md:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('before-after')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#141413] border-b border-[#141413] pb-1 hover:text-[#9C7E54] hover:border-[#9C7E54] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>مشاهده کامل</span>
                <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
