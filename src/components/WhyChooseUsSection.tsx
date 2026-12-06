import React from 'react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="bg-[#F7F5F2] py-20 sm:py-28 border-b border-[#141413]/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
              اصول حرفه‌ای ما
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#141413] leading-snug">
              چرا کارفرمایان راویس را انتخاب می‌کنند
            </h2>
            <p className="text-sm sm:text-base text-[#5C5954] leading-relaxed">
              تضمین کیفیت در ساخت‌وساز حاصل نظم مهندسی، شفافیت مالی و انتخاب دقیق مصالح در هر مرحله از اجرا است.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.index}
                className="pt-6 border-t border-[#141413]/15 space-y-2.5"
              >
                <span className="text-xs font-editorial text-[#9C7E54] tabular-nums block">
                  {item.index}
                </span>
                <h3 className="text-lg font-medium text-[#141413]">{item.title}</h3>
                <p className="text-sm text-[#5C5954] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
