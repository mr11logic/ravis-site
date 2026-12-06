# سایت آتلیه معماری و ساخت راویس

React 19 + Vite + TypeScript + Tailwind 4. سایت استاتیک است و بک‌اند ندارد؛ فرم تماس به یک Webhook (n8n) وصل می‌شود.

## اجرا و بیلد

```bash
npm install
npm run dev        # توسعه روی http://localhost:3000
npm run lint       # بررسی TypeScript
npm run build      # خروجی در پوشه dist
npm run preview    # پیش‌نمایش خروجی نهایی
```

## متغیرهای محیطی

فایل `.env.example` را به `.env.production` کپی و مقدار بده (فقط موقع `npm run build` خوانده می‌شود):

| متغیر | کاربرد |
| --- | --- |
| `VITE_CONTACT_WEBHOOK_URL` | آدرس Production Webhook در n8n. اگر خالی باشد فرم خطا نشان می‌دهد و کاربر را به واتساپ می‌فرستد. |
| `VITE_SITE_URL` | آدرس نهایی سایت (مثلاً `https://ravis.ir`) برای `og:image` و canonical. |

هرچه با پیشوند `VITE_` باشد داخل فایل‌های سایت قرار می‌گیرد و عمومی است؛ هیچ کلید محرمانه‌ای اینجا نگذار.

## فرم تماس با n8n

1. فایل `n8n/ravis-contact-webhook.json` را در n8n import کن.
2. در نود Webhook مقدار «Allowed Origins (CORS)» را دامنهٔ واقعی سایت بگذار (در تست محلی: `http://localhost:3000`).
3. در نود Telegram اعتبارنامه (credential) و `chatId` را تنظیم کن.
4. ورک‌فلو را Active کن و آدرس **Production URL** را در `VITE_CONTACT_WEBHOOK_URL` بگذار.
5. یک درخواست تست از سایت بفرست.

نمونهٔ ورک‌فلو آماده است ولی روی نسخهٔ n8n شما تست نشده؛ بعد از import یک بار اجرایش کن.

## پیش از تحویل (چک‌لیست)

- [ ] `src/config/siteConfig.ts`: تلفن، واتساپ، اینستاگرام، ایمیل، آدرس، ساعت کاری، مختصات نقشه، متن کپی‌رایت، ویدیوی hero
- [ ] `src/data/siteData.ts`: پروژه‌ها، مقاله‌ها، اعضای تیم، آمار و متن‌ها همگی نمونه/ساختگی‌اند و باید با اطلاعات واقعی جایگزین شوند
- [ ] عکس‌ها در `public/images/` (هرکدام ~۱۹۲۰px عرض، فرمت WebP) و `public/og-image.jpg` (۱۲۰۰×۶۳۰) با عکس‌های واقعی کارفرما. عکس‌های فعلی تولید AI هستند و نباید به‌عنوان «قبل/بعد» واقعی منتشر شوند
- [ ] `public/favicon.svg` با لوگوی واقعی
- [ ] `VITE_SITE_URL` و `VITE_CONTACT_WEBHOOK_URL` و CORS در n8n
- [ ] تست روی موبایل، Lighthouse، و ارسال فرم از دامنهٔ نهایی
- [ ] دامنه و هاست به نام کارفرما، و تحویل دسترسی‌ها

## انتشار

بعد از `npm run build`، محتوای پوشهٔ `dist` را روی هر هاست استاتیک آپلود کن. چون مسیرها با `#/` هستند، به تنظیم redirect نیازی نیست.

## کار باقی‌مانده (پیشنهادی)

مسیریابی فعلی بر پایهٔ hash است و برای سئو ضعیف است. برای رتبه‌گرفتن در گوگل بهتر است به React Router با مسیرهای واقعی (`/services`، `/projects/...`) به‌همراه prerender/SSG مهاجرت شود، سپس `sitemap.xml` ساخته و در Google Search Console ثبت شود.
