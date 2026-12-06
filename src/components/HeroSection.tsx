import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { MEDIA_ASSETS, siteConfig } from '../config/siteConfig';
import { PageRoute } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigate: (route: PageRoute, id?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [videoFailed, setVideoFailed] = useState(false);
  const hasVideo = Boolean(siteConfig.heroVideoUrl) && !videoFailed;

  return (
    <section
      aria-label="معرفی آتلیه معماری و ساخت راویس"
      className="relative w-full h-[88vh] min-h-[600px] max-h-[960px] overflow-hidden bg-[#141413] text-white"
    >
      {/* Background Video or Living Cinematic Fallback */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {hasVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={MEDIA_ASSETS.heroPoster}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center"
          >
            <source src={siteConfig.heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <div className="w-full h-full animate-cinematic-pan">
            <ResilientImage
              src={MEDIA_ASSETS.heroPoster}
              alt="نمای شبانه ویلای مدرن با سنگ تراورتن و نورپردازی معماری"
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>
        )}

        {/* Measured Contrast Scrim for Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/30"
        />
      </div>

      {/* Lower-Center Editorial Copy & Dual CTAs */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-10 flex flex-col justify-end items-center text-center pb-14 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-5"
        >
          <p className="text-xs sm:text-sm tracking-[0.18em] text-[#E6D6BC] font-light">
            {siteConfig.companyTagline}
          </p>

          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.2] tracking-tight text-white">
            ساختن آینده، با استانداردی متفاوت
          </h1>

          <p className="text-sm sm:text-lg text-white/85 font-light max-w-xl mx-auto leading-relaxed">
            طراحی، اجرا و بازسازی ساختمان با بالاترین کیفیت و دقت
          </p>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="w-full sm:w-auto min-h-[46px] px-8 py-3 bg-white text-[#141413] text-sm font-medium hover:bg-[#ECE8E1] transition-colors duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>مشاهده پروژه‌ها</span>
              <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto min-h-[46px] px-8 py-3 border border-white/60 bg-black/25 backdrop-blur-sm text-white text-sm font-medium hover:bg-white hover:text-[#141413] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              درخواست مشاوره
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
