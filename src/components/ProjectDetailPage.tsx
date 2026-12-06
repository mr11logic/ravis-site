import React, { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { COMPARISON_PAIRS, PageRoute, ProjectItem } from '../data/siteData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onNavigate: (route: PageRoute, id?: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onNavigate,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(project.coverImage);
  const matchedComparison = project.beforeAfterId
    ? COMPARISON_PAIRS.find((c) => c.id === project.beforeAfterId)
    : undefined;

  return (
    <article className="bg-white pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Back Breadcrumb */}
        <div className="pb-8">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 text-sm text-[#5C5954] hover:text-[#141413] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            <span>بازگشت به گالری پروژه‌ها</span>
          </button>
        </div>

        {/* Project Hero Title & Metadata */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#141413]/10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5954]">
              <span className="text-[#9C7E54] font-medium">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#141413] leading-tight">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-[#5C5954] leading-relaxed max-w-2xl">
              {project.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F7F5F2] p-6 border border-[#141413]/10 self-start">
            <div>
              <p className="text-xs text-[#5C5954] mb-1">مشخصات ابعاد</p>
              <p className="text-sm font-medium text-[#141413]">{project.areaPlaceholder}</p>
            </div>
            <div>
              <p className="text-xs text-[#5C5954] mb-1">زمان‌بندی</p>
              <p className="text-sm font-medium text-[#141413]">{project.yearPlaceholder}</p>
            </div>
            <div className="sm:col-span-2 pt-2 border-t border-[#141413]/10">
              <p className="text-xs text-[#5C5954] mb-2">خدمات انجام‌شده در این پروژه</p>
              <p className="text-sm text-[#141413]">
                {project.servicesPerformed.join(' · ')}
              </p>
            </div>
          </div>
        </header>

        {/* Main Gallery Showcase */}
        <div className="mt-10 space-y-4">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#ECE8E1]">
            <ResilientImage
              src={selectedImage}
              alt={project.title}
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>

          {project.gallery.length > 1 && (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {project.gallery.map((img, index) => {
                const isSelected = img === selectedImage;
                return (
                  <button
                    key={`${img}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    aria-label={`نمایش تصویر ${index + 1} از پروژه`}
                    className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#141413] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={img}
                      alt={`${project.title} - تصویر ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Project Description, Challenge & Solution */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#141413]/10">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-medium text-[#141413]">معرفی و رویکرد پروژه</h2>
            <p className="text-base text-[#5C5954] leading-[1.9]">{project.overview}</p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-2.5 pt-4 border-t border-[#141413]/15">
              <h3 className="text-base font-medium text-[#141413]">چالش‌های فنی و فضایی</h3>
              <p className="text-sm text-[#5C5954] leading-relaxed">{project.challenge}</p>
            </div>
            <div className="space-y-2.5 pt-4 border-t border-[#141413]/15">
              <h3 className="text-base font-medium text-[#141413]">راهکار معماری و اجرا</h3>
              <p className="text-sm text-[#5C5954] leading-relaxed">{project.solution}</p>
            </div>
          </div>
        </div>

        {/* Interactive Before & After when applicable */}
        {matchedComparison && (
          <div className="mt-16 pb-16 border-b border-[#141413]/10 space-y-6">
            <div className="space-y-2">
              <p className="text-xs text-[#9C7E54] font-medium">مستندات تحول بنا</p>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#141413]">
                مقایسه وضعیت پیش و پس از اجرا
              </h2>
            </div>
            <BeforeAfterSlider
              beforeImage={matchedComparison.beforeImage}
              afterImage={matchedComparison.afterImage}
              title={matchedComparison.title}
            />
          </div>
        )}

        {/* Consultation CTA */}
        <div className="mt-16 bg-[#F7F5F2] p-8 sm:p-12 border border-[#141413]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-medium text-[#141413]">
              پروژه مشابهی در نظر دارید؟
            </h2>
            <p className="text-sm text-[#5C5954]">
              برای بررسی فنی، برآورد اولیه و دریافت مشاوره تخصصی با تیم مهندسی ما در ارتباط باشید.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="min-h-[46px] px-7 py-3 bg-[#141413] text-white text-sm font-medium hover:bg-[#9C7E54] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>درخواست مشاوره پروژه</span>
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </article>
  );
};
