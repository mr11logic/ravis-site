import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/siteConfig';
import { PageRoute } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface IntroSectionProps {
  onNavigate: (route: PageRoute, id?: string) => void;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ onNavigate }) => {
  return (
    <section className="bg-white py-20 sm:py-28 border-b border-[#141413]/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Text Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
                درباره رویکرد ما
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.28] text-[#141413]">
                کیفیت، از جزئیات آغاز می‌شود
              </h2>

              <div className="space-y-4 text-base text-[#5C5954] leading-[1.85]">
                <p>
                  آتلیه معماری و ساخت راویس مجموعه‌ای تخصصی در زمینه طراحی معماری، ساخت‌وساز، بازسازی بنیادین و بهسازی فضاهای مسکونی و تجاری است. ما باور داریم ارزش واقعی یک بنا در هماهنگی میان تناسبات فضایی، اصالت مصالح و دقت بی‌نقص اجرایی شکل می‌گیرد.
                </p>
                <p>
                  تیم ما از نخستین نشست مشاوره و طراحی کانسپت تا تحویل نهایی پروژه، با شفافیت فنی و نظارت مستمر کارگاهی همراه کارفرمایان است تا اثری ماندگار، ایمن و متناسب با زیست معاصر خلق شود.
                </p>
              </div>
            </div>

            <div className="pt-10">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex items-center gap-3 min-h-[44px] px-7 py-3 bg-[#141413] text-white text-sm font-medium hover:bg-[#9C7E54] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>بیشتر درباره ما</span>
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>

          {/* Large Architectural Photography Column */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[360px] lg:min-h-[520px] overflow-hidden bg-[#F7F5F2]">
              <ResilientImage
                src={MEDIA_ASSETS.introDetail}
                alt="جزئیات پله سنگی تراورتن و دست‌انداز برنزی در فضای مینیمال"
                className="w-full h-full lg:absolute lg:inset-0 object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
