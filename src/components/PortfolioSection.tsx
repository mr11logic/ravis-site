import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  PageRoute,
  PROJECT_CATEGORIES,
  ProjectCategory,
  PROJECTS_DATA,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onNavigate: (route: PageRoute, id?: string) => void;
  isFullPage?: boolean;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onNavigate,
  isFullPage = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('همه');

  const filteredProjects =
    selectedCategory === 'همه'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === selectedCategory);

  const visibleProjects = isFullPage ? filteredProjects : filteredProjects.slice(0, 4);

  return (
    <section
      className={`bg-white ${
        isFullPage ? 'pt-28 pb-24' : 'py-20 sm:py-28'
      } border-b border-[#141413]/10`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Header & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#141413]/10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
              نمونه پروژه‌ها
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#141413]">
              گزیده آثار طراحی و اجرا
            </h2>
            <p className="text-sm sm:text-base text-[#5C5954] leading-relaxed">
              پروژه‌های مسکونی، تجاری و بازسازی با رویکردی دقیق در جزئیات، مصالح و نور.
            </p>
          </div>

          <div
            role="group"
            aria-label="فیلتر دسته‌بندی پروژه‌ها"
            className="flex flex-wrap items-center gap-1.5 bg-[#F7F5F2] p-1.5 border border-[#141413]/10 self-start"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#141413] text-white'
                      : 'text-[#5C5954] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery */}
        {visibleProjects.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#5C5954]">
            در حال حاضر پروژه‌ای در این دسته‌بندی ثبت نشده است.
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-14">
            {visibleProjects.map((project, idx) => {
              const isFeatured = idx === 0;
              const colSpanClass = isFeatured
                ? 'lg:col-span-7'
                : idx === 1
                ? 'lg:col-span-5'
                : 'lg:col-span-6';

              const aspectClass = isFeatured
                ? 'aspect-[16/10]'
                : idx === 1
                ? 'aspect-[4/3] lg:aspect-[5/4]'
                : 'aspect-[16/10]';

              return (
                <article
                  key={project.id}
                  className={`${colSpanClass} group flex flex-col justify-between`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('project-detail', project.id)}
                      className={`block w-full ${aspectClass} overflow-hidden bg-[#ECE8E1] cursor-pointer text-right`}
                    >
                      <ResilientImage
                        src={project.coverImage}
                        alt={project.title}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="pt-5 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5954]">
                        <span className="text-[#9C7E54] font-medium">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-medium text-[#141413]">
                        <button
                          type="button"
                          onClick={() => onNavigate('project-detail', project.id)}
                          className="text-right hover:text-[#9C7E54] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="text-sm text-[#5C5954] leading-relaxed max-w-xl">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('project-detail', project.id)}
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#141413] border-b border-transparent group-hover:border-[#9C7E54] group-hover:text-[#9C7E54] pb-0.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>مشاهده جزئیات پروژه</span>
                      <ArrowLeft
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {!isFullPage && (
          <div className="mt-14 pt-8 border-t border-[#141413]/10 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="min-h-[46px] px-8 py-3 border border-[#141413] text-sm font-medium text-[#141413] hover:bg-[#141413] hover:text-white transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>مشاهده تمامی پروژه‌ها</span>
              <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
