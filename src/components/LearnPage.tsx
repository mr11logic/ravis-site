import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ARTICLES_DATA, ArticleItem, PageRoute } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface LearnPageProps {
  onNavigate: (route: PageRoute, id?: string) => void;
  selectedArticle?: ArticleItem;
}

export const LearnPage: React.FC<LearnPageProps> = ({
  onNavigate,
  selectedArticle,
}) => {
  if (selectedArticle) {
    return (
      <article className="bg-white pt-28 pb-24">
        <div className="max-w-4xl mx-auto px-6 sm:px-10">
          <div className="pb-8">
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="inline-flex items-center gap-2 text-sm text-[#5C5954] hover:text-[#141413] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              <span>بازگشت به مطالب آموزشی</span>
            </button>
          </div>

          <header className="space-y-4 pb-8 border-b border-[#141413]/10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5954]">
              <span className="text-[#9C7E54] font-medium">{selectedArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.datePlaceholder}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-medium text-[#141413] leading-snug">
              {selectedArticle.title}
            </h1>
            <p className="text-base text-[#5C5954] leading-relaxed">
              {selectedArticle.excerpt}
            </p>
          </header>

          <div className="mt-8 aspect-[16/9] w-full overflow-hidden bg-[#ECE8E1]">
            <ResilientImage
              src={selectedArticle.coverImage}
              alt={selectedArticle.title}
              priority
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-6 text-base sm:text-lg text-[#141413]/85 leading-[2]">
            {selectedArticle.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 p-8 bg-[#F7F5F2] border border-[#141413]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="text-lg font-medium text-[#141413]">
                نیاز به مشاوره تخصصی برای پروژه خود دارید؟
              </h2>
              <p className="text-sm text-[#5C5954]">
                تیم فنی ما آماده پاسخگویی به پرسش‌های اجرایی و برآورد پروژه شماست.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[44px] px-6 py-2.5 bg-[#141413] text-white text-sm font-medium hover:bg-[#9C7E54] transition-colors cursor-pointer whitespace-nowrap"
            >
              درخواست مشاوره
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section className="bg-white pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <header className="space-y-3 pb-12 border-b border-[#141413]/10 max-w-3xl">
          <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
            بیشتر بدانید
          </p>
          <h1 className="text-3xl sm:text-5xl font-medium text-[#141413]">
            دانشنامه معماری، مصالح و بازسازی
          </h1>
          <p className="text-base text-[#5C5954] leading-relaxed">
            مقالات و راهنماهای کاربردی درباره انتخاب مصالح، مدیریت هزینه ساخت‌وساز، اصول بازسازی و نگهداری ساختمان.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          {ARTICLES_DATA.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between border border-[#141413]/10 bg-white hover:border-[#9C7E54]/60 transition-colors"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('article-detail', article.id)}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#ECE8E1] cursor-pointer"
                >
                  <ResilientImage
                    src={article.coverImage}
                    alt={article.title}
                    fallbackTitle={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-6 sm:p-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5954]">
                    <span className="text-[#9C7E54] font-medium">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.datePlaceholder}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-medium text-[#141413] leading-snug">
                    <button
                      type="button"
                      onClick={() => onNavigate('article-detail', article.id)}
                      className="text-right hover:text-[#9C7E54] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h2>

                  <p className="text-sm text-[#5C5954] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-7">
                <button
                  type="button"
                  onClick={() => onNavigate('article-detail', article.id)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#141413] group-hover:text-[#9C7E54] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>بیشتر بخوانید</span>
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
