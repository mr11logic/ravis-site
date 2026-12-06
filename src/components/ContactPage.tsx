import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { SERVICES_DATA } from '../data/siteData';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  serviceType?: string;
  description?: string;
}

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    serviceType: SERVICES_DATA[0].title,
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'failed'>('idle');
  const [honeypot, setHoneypot] = useState('');

  const normalizeDigits = (value: string) =>
    value
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      nextErrors.fullName = 'لطفاً نام و نام خانوادگی معتبر وارد کنید.';
    }

    const cleanPhone = normalizeDigits(form.phone).replace(/[\s\-()+]/g, '');
    if (!/^\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'لطفاً شماره تماس معتبر (حداقل ۸ رقم) وارد کنید.';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'فرمت نشانی ایمیل صحیح نیست.';
    }

    if (!form.serviceType) {
      nextErrors.serviceType = 'لطفاً نوع خدمت مورد نظر را انتخاب کنید.';
    }

    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description = 'لطفاً توضیح کوتاهی (حداقل ۱۰ کاراکتر) درباره پروژه بنویسید.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    if (!validate()) {
      setStatus('error');
      return;
    }

    // فیلد مخفی ضد اسپم: ربات‌ها آن را پر می‌کنند، کاربر واقعی نه.
    if (honeypot) {
      setStatus('success');
      return;
    }

    const webhookUrl = import.meta.env.VITE_CONTACT_WEBHOOK_URL as string | undefined;
    if (!webhookUrl) {
      setStatus('failed');
      return;
    }

    setStatus('submitting');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: normalizeDigits(form.phone).replace(/[\s\-()+]/g, ''),
          email: form.email.trim(),
          serviceType: form.serviceType,
          description: form.description.trim(),
          website: honeypot,
          submittedAt: new Date().toISOString(),
          page: window.location.href,
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
    } catch {
      setStatus('failed');
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      phone: '',
      email: '',
      serviceType: SERVICES_DATA[0].title,
      description: '',
    });
    setErrors({});
    setStatus('idle');
  };

  return (
    <section className="bg-white pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <header className="space-y-3 pb-12 border-b border-[#141413]/10 max-w-3xl">
          <p className="text-xs tracking-widest text-[#9C7E54] font-medium">
            تماس با ما
          </p>
          <h1 className="text-3xl sm:text-5xl font-medium text-[#141413]">
            درخواست مشاوره و برآورد پروژه
          </h1>
          <p className="text-base text-[#5C5954] leading-relaxed">
            مشخصات پروژه خود را ارسال کنید یا از طریق تماس مستقیم و واتساپ با تیم فنی راویس در ارتباط باشید.
          </p>
        </header>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div
                role="status"
                className="p-8 sm:p-10 bg-[#F7F5F2] border border-[#141413]/15 space-y-5"
              >
                <div className="flex items-center gap-3 text-[#141413]">
                  <CheckCircle2 className="w-6 h-6 text-[#9C7E54] shrink-0" />
                  <h2 className="text-xl font-medium">
                    درخواست شما با موفقیت ثبت و آماده بررسی شد
                  </h2>
                </div>
                <p className="text-sm text-[#5C5954] leading-relaxed">
                  سپاسگزاریم {form.fullName}. درخواست شما برای خدمت «{form.serviceType}» ارسال شد و کارشناسان ما در اولین فرصت با شما تماس می‌گیرند. در صورت تمایل می‌توانید پیام خود را مستقیماً در واتساپ هم ارسال کنید.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={getWhatsAppUrl(
                      `سلام، ${form.fullName} هستم. درخواست مشاوره برای «${form.serviceType}» دارم. شماره تماس: ${form.phone}. توضیحات: ${form.description}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-6 py-2.5 bg-[#141413] text-white text-sm font-medium hover:bg-[#9C7E54] transition-colors inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>ارسال مستقیم در واتساپ</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] px-6 py-2.5 border border-[#141413]/20 text-sm font-medium text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                  >
                    ثبت درخواست جدید
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6 relative">
                {status === 'failed' && (
                  <div
                    role="alert"
                    className="p-4 bg-[#F7F5F2] border border-red-800/30 text-red-900 text-sm flex items-center gap-3"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>
                      ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید یا از طریق{' '}
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-medium"
                      >
                        واتساپ
                      </a>{' '}
                      یا تماس تلفنی با ما در ارتباط باشید.
                    </span>
                  </div>
                )}

                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="website">وب‌سایت</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {status === 'error' && Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="p-4 bg-[#F7F5F2] border border-red-800/30 text-red-900 text-sm flex items-center gap-3"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>لطفاً فیلدهای مشخص‌شده را به‌درستی تکمیل کنید.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="block text-sm font-medium text-[#141413]">
                      نام و نام خانوادگی <span className="text-[#9C7E54]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="نام کامل خود را وارد کنید"
                      className="w-full min-h-[46px] px-4 py-3 bg-[#F7F5F2] border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-800">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-medium text-[#141413]">
                      شماره تماس <span className="text-[#9C7E54]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="09120000000"
                      className="w-full min-h-[46px] px-4 py-3 bg-[#F7F5F2] border border-[#141413]/15 text-sm text-[#141413] text-left focus:outline-none focus:border-[#141413] tabular-nums"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-800">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-[#141413]">
                      نشانی ایمیل (اختیاری)
                    </label>
                    <input
                      id="email"
                      type="email"
                      dir="ltr"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="name@example.com"
                      className="w-full min-h-[46px] px-4 py-3 bg-[#F7F5F2] border border-[#141413]/15 text-sm text-[#141413] text-left focus:outline-none focus:border-[#141413]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-800">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="serviceType" className="block text-sm font-medium text-[#141413]">
                      نوع خدمات مورد نیاز <span className="text-[#9C7E54]">*</span>
                    </label>
                    <select
                      id="serviceType"
                      value={form.serviceType}
                      onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                      className="w-full min-h-[46px] px-4 py-3 bg-[#F7F5F2] border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                    >
                      {SERVICES_DATA.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="description" className="block text-sm font-medium text-[#141413]">
                    توضیحات پروژه <span className="text-[#9C7E54]">*</span>
                  </label>
                  <textarea
                    id="description"
                    rows={5}
                    value={form.description}
                    onChange={(e) => {
                      setForm({ ...form, description: e.target.value });
                      if (errors.description) setErrors({ ...errors, description: undefined });
                    }}
                    placeholder="موقعیت ملک، متراژ تقریبی، وضعیت فعلی و اهداف خود را به‌اختصار شرح دهید..."
                    className="w-full px-4 py-3 bg-[#F7F5F2] border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413] leading-relaxed"
                  />
                  {errors.description && (
                    <p className="text-xs text-red-800">{errors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="min-h-[48px] px-9 py-3 bg-[#141413] text-white text-sm font-medium hover:bg-[#9C7E54] transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  {status === 'submitting' ? 'در حال ارسال…' : 'ارسال درخواست مشاوره'}
                </button>
              </form>
            )}
          </div>

          {/* Editable Contact Info + Map Location Placeholder */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 bg-[#F7F5F2] border border-[#141413]/10 space-y-6">
              <h2 className="text-xl font-medium text-[#141413]">اطلاعات تماس دفتر مرکزی</h2>

              <ul className="space-y-4 text-sm text-[#5C5954]">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9C7E54] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-[#5C5954]/80 mb-0.5">تلفن مستقیم</p>
                    <a
                      href={siteConfig.phoneHref}
                      className="font-medium text-[#141413] hover:text-[#9C7E54] transition-colors tabular-nums"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <WhatsAppIcon className="w-4 h-4 text-[#9C7E54] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-[#5C5954]/80 mb-0.5">واتساپ مهندسی و مشاوره</p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#141413] hover:text-[#9C7E54] transition-colors"
                    >
                      شروع گفت‌وگوی مستقیم در واتساپ
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9C7E54] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-[#5C5954]/80 mb-0.5">پست الکترونیک</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      dir="ltr"
                      className="font-medium text-[#141413] hover:text-[#9C7E54] transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9C7E54] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-[#5C5954]/80 mb-0.5">نشانی دفتر</p>
                    <p className="font-medium text-[#141413] leading-relaxed">
                      {siteConfig.officeAddress}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#9C7E54] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-[#5C5954]/80 mb-0.5">ساعات پاسخگویی</p>
                    <p className="font-medium text-[#141413] leading-relaxed">
                      {siteConfig.workingHours}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <InstagramIcon className="w-4 h-4 text-[#9C7E54] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-[#5C5954]/80 mb-0.5">اینستاگرام</p>
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="font-medium text-[#141413] hover:text-[#9C7E54] transition-colors"
                    >
                      {siteConfig.instagramHandle}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Architectural Map Location Section (Editable Placeholder) */}
            <div className="border border-[#141413]/15 bg-[#ECE8E1] p-6 sm:p-8 space-y-5 relative overflow-hidden">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#9C7E54] font-medium">موقعیت روی نقشه</p>
                  <h3 className="text-lg font-medium text-[#141413] mt-1">
                    {siteConfig.officeCity}
                  </h3>
                </div>
                <MapPin className="w-6 h-6 text-[#141413]" strokeWidth={1.5} />
              </div>

              {/* Clean Architectural Grid Map Graphic */}
              <div className="aspect-[16/9] bg-white/70 border border-[#141413]/10 relative flex items-center justify-center p-4">
                <svg
                  viewBox="0 0 400 220"
                  className="w-full h-full opacity-55"
                  aria-hidden="true"
                >
                  <path
                    d="M0 45 H400 M0 110 H400 M0 165 H400 M75 0 V220 M190 0 V220 M310 0 V220"
                    stroke="#141413"
                    strokeWidth="0.6"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M40 200 L190 110 L360 35"
                    stroke="#9C7E54"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <circle cx="190" cy="110" r="8" fill="#141413" />
                  <circle cx="190" cy="110" r="18" stroke="#9C7E54" strokeWidth="1" fill="none" />
                </svg>
                <div className="absolute bottom-3 right-3 left-3 bg-white/95 border border-[#141413]/10 px-3 py-2 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#5C5954] truncate" dir="ltr">
                    {siteConfig.mapPlaceholderCoordinates}
                  </span>
                </div>
              </div>

              <a
                href={siteConfig.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#141413] hover:text-[#9C7E54] transition-colors"
              >
                <span>مسیریابی در نقشه (قابل تنظیم با مختصات دفتر)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
