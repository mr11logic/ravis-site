/**
 * فایل پیکربندی مرکزی وب‌سایت (قابل ویرایش)
 * تمامی اطلاعات تماس، نام شرکت، لینک‌های شبکه‌های اجتماعی، آدرس ویدیو و تصاویر
 * از این فایل مدیریت می‌شوند تا به‌سادگی قابل جایگزینی با اطلاعات واقعی باشند.
 */

export const MEDIA_ASSETS = {
  heroPoster: `${import.meta.env.BASE_URL}images/hero.webp`,
  introDetail: `${import.meta.env.BASE_URL}images/intro.webp`,
  beforeInterior: `${import.meta.env.BASE_URL}images/before-interior.webp`,
  afterInterior: `${import.meta.env.BASE_URL}images/after-interior.webp`,
  beforeFacade: `${import.meta.env.BASE_URL}images/before-facade.webp`,
  afterFacade: `${import.meta.env.BASE_URL}images/after-facade.webp`,
} as const;

export interface SiteConfig {
  companyName: string;
  companyNameEn: string;
  companyTagline: string;
  logoAlt: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string; // بدون علامت + و فاصله (مثال: 989120000000)
  whatsappDefaultMessage: string;
  instagramUrl: string;
  instagramHandle: string;
  email: string;
  officeAddress: string;
  officeCity: string;
  workingHours: string;
  mapPlaceholderCoordinates: string;
  mapExternalUrl: string;
  /**
   * آدرس فایل ویدیوی MP4 یا WebM برای پس‌زمینه بخش Hero.
   * در صورت خالی بودن یا عدم بارگذاری ویدیو، تصویر باکیفیت معماری به‌صورت خودکار و روان نمایش داده می‌شود.
   */
  heroVideoUrl: string;
  copyrightNotice: string;
}

export const siteConfig: SiteConfig = {
  companyName: 'راویس',
  companyNameEn: 'RAVIS',
  companyTagline: 'آتلیه معماری، ساخت و بازسازی لوکس ساختمان',
  logoAlt: 'نشان تجاری آتلیه معماری و ساخت راویس',
  phoneDisplay: '۰۲۱-۲۲۰۰۰۰۰۰ (شماره تماس قابل ویرایش)',
  phoneHref: 'tel:+982122000000',
  whatsappNumber: '989120000000',
  whatsappDefaultMessage: 'سلام، برای مشاوره طراحی و اجرای پروژه ساختمانی با شما تماس می‌گیرم.',
  instagramUrl: 'https://instagram.com/ravis.architecture.placeholder',
  instagramHandle: '@ravis.architecture',
  email: 'info@ravis-studio.example',
  officeAddress: 'تهران، منطقه ۱ (آدرس دفتر مرکزی — قابل ویرایش با نشانی دقیق شرکت)',
  officeCity: 'تهران، ایران',
  workingHours: 'شنبه تا چهارشنبه: ۹:۰۰ تا ۱۸:۰۰ | پنج‌شنبه‌ها: ۹:۰۰ تا ۱۳:۳۰',
  mapPlaceholderCoordinates: '۳۵.۷۹۷۹° N, ۵۱.۴۳۵۳° E — موقعیت مکانی قابل تنظیم',
  mapExternalUrl: 'https://maps.google.com/?q=35.7979,51.4353',
  heroVideoUrl: '', // آدرس فایل MP4 شرکتی خود را در اینجا قرار دهید (برای مثال: '/videos/hero-showreel.mp4')
  copyrightNotice: 'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به آتلیه معماری و ساخت راویس است.',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage ?? siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}
