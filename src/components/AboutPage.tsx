import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { MEDIA_ASSETS, siteConfig } from '../config/siteConfig';
import { PageRoute, TEAM_PLACEHOLDERS } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute, id?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Editorial Hero Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#141413]/10 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
              درباره {siteConfig.companyName}
            </p>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#141413] leading-tight">
              معماری اصیل، مهندسی دقیق و تعهد به کیفیت پایدار
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#5C5954] leading-[1.85]">
              ما در آتلیه معماری و ساخت راویس، طراحی و اجرا را دو بخش جدا از هم نمی‌بینیم؛ کیفیت نهایی یک ساختمان نتیجه پیوند مستقیم ایده‌های معماری با نظم کارگاهی و مهارت استادکاران است.
            </p>
          </div>
        </header>

        {/* Full-Width Architectural Photography */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 aspect-[16/9] overflow-hidden bg-[#ECE8E1]">
            <ResilientImage
              src={MEDIA_ASSETS.heroPoster}
              alt="معماری مدرن مسکونی اجراشده توسط راویس"
              priority
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#ECE8E1]">
            <ResilientImage
              src={MEDIA_ASSETS.introDetail}
              alt="جزئیات سنگ و نور در فضای داخلی"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Mission, Vision, Philosophy */}
        <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 pb-20 border-b border-[#141413]/10">
          <div className="space-y-3 pt-6 border-t border-[#141413]/20">
            <h2 className="text-xl font-medium text-[#141413]">ماموریت ما</h2>
            <p className="text-sm sm:text-base text-[#5C5954] leading-relaxed">
              ارائه خدمات یکپارچه طراحی، ساخت و بازسازی ساختمان با استانداردهای دقیق مهندسی، شفافیت کامل در فرآیند اجرا و ارتقای کیفیت فضاهای زیست و کار.
            </p>
          </div>

          <div className="space-y-3 pt-6 border-t border-[#141413]/20">
            <h2 className="text-xl font-medium text-[#141413]">چشم‌انداز</h2>
            <p className="text-sm sm:text-base text-[#5C5954] leading-relaxed">
              تبدیل شدن به مرجعی قابل اعتماد برای کارفرمایانی که به دنبال ساخت‌وساز ماندگار، معماری بی‌هیاهو و اجرای دقیق بدون اتلاف منابع هستند.
            </p>
          </div>

          <div className="space-y-3 pt-6 border-t border-[#141413]/20">
            <h2 className="text-xl font-medium text-[#141413]">فلسفه کاری</h2>
            <p className="text-sm sm:text-base text-[#5C5954] leading-relaxed">
              پرهیز از تجمل‌گرایی سطحی و تمرکز بر تناسبات فضایی، نور طبیعی، مصالح صادق و جزئیاتی که در گذر سال‌ها ارزش خود را حفظ می‌کنند.
            </p>
          </div>
        </section>

        {/* Construction & Renovation Approach */}
        <section className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-[#141413]/10">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
              فرآیند کار ما
            </p>
            <h2 className="text-3xl font-medium text-[#141413]">
              رویکرد ما در ساخت و بازسازی
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-6 bg-[#F7F5F2] border border-[#141413]/10 space-y-2">
              <span className="text-xs font-editorial text-[#9C7E54]">۰۱</span>
              <h3 className="text-lg font-medium text-[#141413]">شناخت و ارزیابی فنی</h3>
              <p className="text-sm text-[#5C5954] leading-relaxed">
                بازدید میدانی، بررسی سازه و تاسیسات موجود، تحلیل نیازهای کارفرما و تعیین چارچوب بودجه و زمان‌بندی واقع‌بینانه.
              </p>
            </div>
            <div className="p-6 bg-[#F7F5F2] border border-[#141413]/10 space-y-2">
              <span className="text-xs font-editorial text-[#9C7E54]">۰۲</span>
              <h3 className="text-lg font-medium text-[#141413]">طراحی و نقشه‌های اجرایی</h3>
              <p className="text-sm text-[#5C5954] leading-relaxed">
                تدوین طرح معماری، انتخاب دقیق مصالح و تهیه نقشه‌های فاز دو تا پیش از آغاز کارگاه، تمام جزئیات مشخص باشند.
              </p>
            </div>
            <div className="p-6 bg-[#F7F5F2] border border-[#141413]/10 space-y-2">
              <span className="text-xs font-editorial text-[#9C7E54]">۰۳</span>
              <h3 className="text-lg font-medium text-[#141413]">اجرای نظارت‌شده و دقیق</h3>
              <p className="text-sm text-[#5C5954] leading-relaxed">
                حضور مستمر مهندسان ناظر در کارگاه، کنترل کیفیت متریال ورودی و رعایت کامل مبحث‌های ایمنی و مقررات ملی ساختمان.
              </p>
            </div>
            <div className="p-6 bg-[#F7F5F2] border border-[#141413]/10 space-y-2">
              <span className="text-xs font-editorial text-[#9C7E54]">۰۴</span>
              <h3 className="text-lg font-medium text-[#141413]">تحویل و پشتیبانی پس از اجرا</h3>
              <p className="text-sm text-[#5C5954] leading-relaxed">
                بررسی نهایی تمامی سیستم‌های تاسیساتی و سطوح معماری پیش از تحویل و ارائه مستندات فنی پروژه به کارفرما.
              </p>
            </div>
          </div>
        </section>

        {/* Team Presentation (Editable Placeholders) */}
        <section className="mt-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
                تیم تخصصی
              </p>
              <h2 className="text-3xl font-medium text-[#141413]">ساختار راهبری پروژه</h2>
            </div>
            <p className="text-xs text-[#5C5954]">
              مشخصات اعضای تیم از فایل داده‌ها قابل ویرایش و تکمیل با نام‌های واقعی شرکت است.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_PLACEHOLDERS.map((member, index) => (
              <div
                key={index}
                className="p-8 bg-[#F7F5F2] border border-[#141413]/10 space-y-4"
              >
                <div className="w-14 h-14 border border-[#141413]/20 flex items-center justify-center font-editorial text-lg text-[#9C7E54]">
                  0{index + 1}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-medium text-[#141413]">{member.name}</h3>
                  <p className="text-xs text-[#9C7E54] font-medium">{member.role}</p>
                </div>
                <p className="text-sm text-[#5C5954] leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-20 pt-12 border-t border-[#141413]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-medium text-[#141413]">
              آماده گفت‌وگو درباره پروژه شما هستیم
            </h2>
            <p className="text-sm text-[#5C5954]">
              از مشاوره پیش از ساخت تا نوسازی کامل بنا همراه شما هستیم.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="min-h-[46px] px-7 py-3 bg-[#141413] text-white text-sm font-medium hover:bg-[#9C7E54] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <span>رزرو نشست مشاوره</span>
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  );
};
