import { MEDIA_ASSETS } from '../config/siteConfig';

export type PageRoute =
  | 'home'
  | 'services'
  | 'projects'
  | 'before-after'
  | 'about'
  | 'learn'
  | 'contact'
  | 'project-detail'
  | 'article-detail';

export interface NavItem {
  id: Exclude<PageRoute, 'project-detail' | 'article-detail'>;
  label: string;
  enLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'صفحه اصلی', enLabel: 'Home' },
  { id: 'services', label: 'خدمات ما', enLabel: 'Services' },
  { id: 'projects', label: 'پروژه‌ها', enLabel: 'Projects' },
  { id: 'before-after', label: 'قبل و بعد', enLabel: 'Before & After' },
  { id: 'about', label: 'درباره ما', enLabel: 'About Us' },
  { id: 'learn', label: 'بیشتر بدانید', enLabel: 'Journal' },
  { id: 'contact', label: 'تماس با ما', enLabel: 'Contact' },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  image: string;
  imageCropClass: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'design-build',
    index: '۰۱',
    title: 'طراحی و اجرای ساختمان',
    shortDescription: 'تلفیق معماری معاصر با مهندسی دقیق سازه، از ایده‌پردازی اولیه تا تحویل کلید پروژه.',
    fullDescription:
      'در خدمات طراحی و اجرای یکپارچه، تمام مراحل از مطالعات اقلیمی و طراحی کانسپت تا نقشه‌های اجرایی و عملیات ساخت تحت نظارت مستقیم یک تیم منسجم انجام می‌شود تا کیفیت نهایی دقیقاً منطبق بر طرح مصوب باشد.',
    deliverables: ['طراحی فاز یک و فاز دو معماری', 'مهندسی سازه و تاسیسات مکانیکی و برقی', 'اجرای کامل سفت‌کاری و نازک‌کاری', 'مدیریت کیفیت مصالح'],
    image: MEDIA_ASSETS.heroPoster,
    imageCropClass: 'object-center',
  },
  {
    id: 'renovation',
    index: '۰۲',
    title: 'بازسازی ساختمان',
    shortDescription: 'احیای فضاهای فرسوده و تبدیل بناهای قدیمی به محیط‌هایی کارآمد، روشن و امروزی.',
    fullDescription:
      'بازسازی اصولی تنها تغییر ظاهر نیست؛ ما زیرساخت‌های تاسیساتی، عایق‌های حرارتی و صوتی، پلان حرکتی و نورپردازی بنا را بازتعریف می‌کنیم تا عمر مفید و ارزش اقتصادی ملک به‌طور چشمگیری افزایش یابد.',
    deliverables: ['بهسازی و اصلاح پلان معماری', 'نوسازی کامل تاسیسات و لوله‌کشی', 'تغییر متریال کف، دیوار و سقف', 'استانداردسازی عایق‌های انرژی'],
    image: MEDIA_ASSETS.afterInterior,
    imageCropClass: 'object-center',
  },
  {
    id: 'interior-design',
    index: '۰۳',
    title: 'طراحی داخلی و دکوراسیون',
    shortDescription: 'خلق فضاهای آرامش‌بخش با تمرکز بر نور طبیعی، تناسبات هندسی و مصالح اصیل.',
    fullDescription:
      'رویکرد ما در معماری داخلی بر پایه سادگی ماندگار، انتخاب سنگ‌های طبیعی، چوب‌های فرآوری‌شده و نورپردازی خطی مخفی شکل می‌گیرد تا هر فضا هویتی منحصربه‌فرد و کاربری روان داشته باشد.',
    deliverables: ['طراحی سه‌بعدی و انتخاب پالت متریال', 'طراحی مبلمان سفارشی و کابینت معماری', 'طراحی نورپردازی دکوراتیو و فنی', 'اجرای جزئیات چوب، سنگ و فلز'],
    image: MEDIA_ASSETS.introDetail,
    imageCropClass: 'object-center',
  },
  {
    id: 'facade-execution',
    index: '۰۴',
    title: 'اجرای نمای ساختمان',
    shortDescription: 'طراحی و اجرای نماهای مدرن سنگی، خشک، شیشه‌ای و ترکیبی با جزئیات اجرایی دقیق.',
    fullDescription:
      'نما نخستین گفت‌وگوی ساختمان با شهر است. ما سیستم‌های نمای خشک، صفحات سنگ لایم‌استون و تراورتن، لوورهای آلومینیومی و پنجره‌های کرتین‌وال را با زیرسازی مهندسی‌شده و مقاوم در برابر عوامل جوی اجرا می‌کنیم.',
    deliverables: ['طراحی سه‌بعدی نمای روز و شب', 'محاسبات اتصالات و زیرسازی فلزی', 'اجرای نماهای خشک سرامیکی و سنگی', 'نورپردازی تخصصی نما'],
    image: MEDIA_ASSETS.afterFacade,
    imageCropClass: 'object-center',
  },
  {
    id: 'repairs-modernization',
    index: '۰۵',
    title: 'تعمیرات و نوسازی',
    shortDescription: 'رفع فرسودگی‌های ساختاری، رطوبت، تاسیسات و به‌روزرسانی فضاهای مسکونی و اداری.',
    fullDescription:
      'خدمات تعمیرات تخصصی و نوسازی هدفمند برای واحدها و ساختمان‌هایی طراحی شده است که نیازمند ارتقای فنی، رفع ایرادات اجرایی گذشته و به‌روزرسانی سریع با کمترین مزاحمت محیطی هستند.',
    deliverables: ['عایق‌کاری و رفع نشت‌های ساختمانی', 'به‌روزرسانی سرویس‌ها و آشپزخانه‌ها', 'بازسازی کف‌سازی و رنگ‌آمیزی تخصصی', 'تعویض پنجره‌های دوجداره و عایق'],
    image: MEDIA_ASSETS.afterInterior,
    imageCropClass: 'object-left',
  },
  {
    id: 'civil-projects',
    index: '۰۶',
    title: 'اجرای پروژه‌های عمرانی',
    shortDescription: 'مدیریت اجرایی پروژه‌های ساختمانی میان‌مقیاس و بزرگ‌مقیاس مطابق استانداردهای فنی.',
    fullDescription:
      'اجرای دقیق اسکلت‌های بتنی و فلزی، گودبرداری و پایدارسازی، و هماهنگی پیمانکاران تخصصی در پروژه‌های تجاری، اداری و مجتمع‌های مسکونی با پایش مستمر آزمایشگاهی و فنی.',
    deliverables: ['گودبرداری و پایدارسازی ایمن', 'اجرای اسکلت بتنی و فلزی طبق مبحث مقررات ملی', 'کنترل کیفیت بتن و جوش', 'زمان‌بندی و کنترل مدارک کارگاهی'],
    image: MEDIA_ASSETS.afterFacade,
    imageCropClass: 'object-top',
  },
  {
    id: 'specialized-consulting',
    index: '۰۷',
    title: 'مشاوره تخصصی ساختمان',
    shortDescription: 'ارزیابی فنی ملک، امکان‌سنجی اقتصادی، انتخاب متریال و بهینه‌سازی طرح پیش از ساخت.',
    fullDescription:
      'پیش از آغاز هر سرمایه‌گذاری یا عملیات بازسازی، تحلیل دقیق فنی و اقتصادی مانع از هزینه‌های پیش‌بینی‌نشده می‌شود. ما گزارش‌های کارشناسی شفاف برای تصمیم‌گیری مطمئن کارفرمایان ارائه می‌دهیم.',
    deliverables: ['بازدید کارشناسی و ارزیابی سازه', 'برآورد اولیه هزینه و زمان اجرا', 'بهینه‌سازی نقشه‌ها برای کاهش پرت مصالح', 'مشاوره انتخاب سیستم‌های تاسیساتی'],
    image: MEDIA_ASSETS.introDetail,
    imageCropClass: 'object-bottom',
  },
  {
    id: 'project-management',
    index: '۰۸',
    title: 'مدیریت و نظارت پروژه',
    shortDescription: 'نظارت مقیم و عالیه بر اجرا، کنترل هزینه، مدیریت زمان‌بندی و گزارش‌دهی شفاف.',
    fullDescription:
      'نماینده فنی کارفرما در کارگاه هستیم تا تمامی مراحل خرید، اجرا، صورت‌وضعیت‌ها و تحویل کار مطابق نقشه‌های مصوب، برنامه زمان‌بندی و بودجه توافق‌شده پیش برود.',
    deliverables: ['برنامه‌ریزی و کنترل پروژه (CPM)', 'گزارش‌های منظم پیشرفت کارگاه', 'تطبیق فنی اجرا با نقشه‌های فاز دو', 'کنترل صورت‌وضعیت‌ها و کیفیت تحویل'],
    image: MEDIA_ASSETS.heroPoster,
    imageCropClass: 'object-right',
  },
];

export interface ComparisonPair {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  scope: string;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
}

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: 'living-room-transformation',
    title: 'بازسازی بنیادین فضای نشیمن مسکونی',
    subtitle: 'تبدیل یک واحد قدیمی و کم‌نور به فضایی یکپارچه با متریال سنگ تراورتن و بلوط طبیعی',
    location: 'محله فرمانیه (موقعیت نمونه قابل ویرایش)',
    scope: 'تغییر کامل کف‌سازی، بازطراحی پنجره قدی، نورپردازی خطی و اجرای شومینه سنگی',
    beforeImage: MEDIA_ASSETS.beforeInterior,
    afterImage: MEDIA_ASSETS.afterInterior,
    beforeCaption: 'وضعیت اولیه پیش از مداخله معماری: سطوح فرسوده و نورپردازی نامناسب',
    afterCaption: 'نتیجه نهایی پس از اجرا: گچ‌بری صاف گالری، سنگ تراورتن و نور یکنواخت',
  },
  {
    id: 'urban-facade-renewal',
    title: 'نوسازی کامل نمای ساختمان اداری و تجاری',
    subtitle: 'ارتقای هویت بصری و بهینه‌سازی پوسته حرارتی یک ساختمان چهارطبقه شهری',
    location: 'خیابان فرشته (موقعیت نمونه قابل ویرایش)',
    scope: 'اجرای نمای خشک سنگ لایم‌استون، جداره شیشه‌ای آنودایز و لوورهای برنزی',
    beforeImage: MEDIA_ASSETS.beforeFacade,
    afterImage: MEDIA_ASSETS.afterFacade,
    beforeCaption: 'پیش از بازسازی: فرسودگی آجر و سیمان، تاسیسات نمایان و پنجره‌های غیراستاندارد',
    afterCaption: 'پس از اجرا: نمای مدرن سنگ طبیعی، جداره‌های عایق و نورپردازی خطی شبانه',
  },
];

export type ProjectCategory =
  | 'همه'
  | 'مسکونی'
  | 'تجاری'
  | 'بازسازی'
  | 'طراحی داخلی'
  | 'طراحی نما';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'همه',
  'مسکونی',
  'تجاری',
  'بازسازی',
  'طراحی داخلی',
  'طراحی نما',
];

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'همه'>;
  location: string;
  areaPlaceholder: string;
  yearPlaceholder: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  coverImage: string;
  gallery: string[];
  servicesPerformed: string[];
  beforeAfterId?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'villa-lavasan-stone',
    title: 'اقامتگاه سنگی دشت نور',
    category: 'مسکونی',
    location: 'منطقه لواسان (موقعیت قابل ویرایش)',
    areaPlaceholder: 'مساحت زیربنا: [قابل تکمیل بر اساس پروژه]',
    yearPlaceholder: 'سال اجرا: [قابل ویرایش]',
    shortDescription: 'طراحی و اجرای ویلای مدرن با جداره‌های شفاف شیشه‌ای، سنگ تراورتن بی‌موج و حوضچه بازتابی.',
    overview:
      'این پروژه مسکونی بر پایه پیوند کامل فضای داخلی و محوطه بیرونی طراحی شده است. استفاده از صفحات عریض سنگ تراورتن، سقف‌های کنسول‌شده فلزی و پنجره‌های تمام‌قد بدون فریم، مرز میان درون و بیرون بنا را به حداقل می‌رساند.',
    challenge:
      'شیب طبیعی زمین و نیاز به کنترل حرارتی جداره‌های وسیع شیشه‌ای در فصول سرد و گرم سال.',
    solution:
      'استفاده از شیشه‌های دوجداره کنترل‌کننده انرژی، اجرای سایه‌بان‌های معماری عمیق و سیستم گرمایش از کف هوشمند.',
    coverImage: MEDIA_ASSETS.heroPoster,
    gallery: [MEDIA_ASSETS.heroPoster, MEDIA_ASSETS.introDetail, MEDIA_ASSETS.afterInterior],
    servicesPerformed: ['طراحی و اجرای ساختمان', 'اجرای نمای ساختمان', 'طراحی داخلی و دکوراسیون'],
  },
  {
    id: 'residence-farmanieh-renovation',
    title: 'بازسازی پنت‌هاوس باغی',
    category: 'بازسازی',
    location: 'محله فرمانیه (موقعیت قابل ویرایش)',
    areaPlaceholder: 'مساحت زیربنا: [قابل تکمیل بر اساس پروژه]',
    yearPlaceholder: 'سال اجرا: [قابل ویرایش]',
    shortDescription: 'نوسازی کامل واحد مسکونی قدیمی با تمرکز بر روشنایی طبیعی، سنگ تراورتن و کف‌پوش بلوط.',
    overview:
      'در این بازسازی جامع، دیوارهای غیرباربر که مانع ورود نور طبیعی به عمق فضا می‌شدند حذف گردید و نشیمن مرکزی با دید مستقیم به فضای سبز بیرونی بازآفرینی شد.',
    challenge:
      'سقف‌های کوتاه، تاسیسات فرسوده و نبود یکپارچگی میان فضاهای عمومی و خصوصی.',
    solution:
      'طراحی سقف‌های فلت با چراغ‌های خطی توکار، اجرای شومینه یکپارچه سنگی و تعویض کامل پنجره‌ها با پروفیل‌های ترمال‌بریک.',
    coverImage: MEDIA_ASSETS.afterInterior,
    gallery: [MEDIA_ASSETS.afterInterior, MEDIA_ASSETS.beforeInterior, MEDIA_ASSETS.introDetail],
    servicesPerformed: ['بازسازی ساختمان', 'طراحی داخلی و دکوراسیون', 'تعمیرات و نوسازی'],
    beforeAfterId: 'living-room-transformation',
  },
  {
    id: 'veridian-commercial-facade',
    title: 'ساختمان اداری و گالری فرشته',
    category: 'تجاری',
    location: 'خیابان فرشته (موقعیت قابل ویرایش)',
    areaPlaceholder: 'مساحت زیربنا: [قابل تکمیل بر اساس پروژه]',
    yearPlaceholder: 'سال اجرا: [قابل ویرایش]',
    shortDescription: 'بازطراحی و اجرای نمای خشک سنگ لایم‌استون همراه با لوورهای آلومینیومی برنزی.',
    overview:
      'پروژه ارتقای یک ساختمان تجاری‌ـ‌اداری چهارطبقه در بافت متراکم شهری که با حفظ اسکلت اصلی، هویت بیرونی و عملکرد انرژی آن به‌طور کامل نوسازی شد.',
    challenge:
      'فرسودگی شدید پوسته بیرونی، وجود تاسیسات پراکنده روی نما و ترافیک محدوده در زمان اجرا.',
    solution:
      'اجرای سیستم نمای خشک کارخانه‌ای، پنهان‌سازی تجهیزات تاسیساتی پشت لوورهای برنزی متحرک و نصب نورپردازی خطی کم‌مصرف.',
    coverImage: MEDIA_ASSETS.afterFacade,
    gallery: [MEDIA_ASSETS.afterFacade, MEDIA_ASSETS.beforeFacade, MEDIA_ASSETS.heroPoster],
    servicesPerformed: ['اجرای نمای ساختمان', 'اجرای پروژه‌های عمرانی', 'مدیریت و نظارت پروژه'],
    beforeAfterId: 'urban-facade-renewal',
  },
  {
    id: 'monolith-staircase-gallery',
    title: 'دوبلکس مینیمال الهیه',
    category: 'طراحی داخلی',
    location: 'محله الهیه (موقعیت قابل ویرایش)',
    areaPlaceholder: 'مساحت زیربنا: [قابل تکمیل بر اساس پروژه]',
    yearPlaceholder: 'سال اجرا: [قابل ویرایش]',
    shortDescription: 'طراحی و اجرای راه‌پله منحنی سنگ طبیعی، دست‌انداز برنزی و پوشش‌های میکروسمنت گرم.',
    overview:
      'محور اصلی این فضای دوبلکس، راه‌پله‌ای یکپارچه است که هم‌زمان نقش عنصر سازه‌ای و مجسمه‌گونه خانه را ایفا می‌کند. نور خورشید از پنجره کناری در طول روز سایه‌های هندسی پویا بر دیوارهای بافت‌دار می‌آفریند.',
    challenge:
      'اجرای قوس دقیق نرده سنگی و اتصال بدون درز دست‌انداز فلزی برنزی با دیوار گچی.',
    solution:
      'مدل‌سازی دقیق دیجیتال پیش از برش سنگ و اجرای دست‌انداز دست‌ساز با پرداخت برنز مات.',
    coverImage: MEDIA_ASSETS.introDetail,
    gallery: [MEDIA_ASSETS.introDetail, MEDIA_ASSETS.afterInterior, MEDIA_ASSETS.heroPoster],
    servicesPerformed: ['طراحی داخلی و دکوراسیون', 'مشاوره تخصصی ساختمان'],
  },
  {
    id: 'kashan-urban-exterior',
    title: 'پوسته معاصر و بهسازی نما',
    category: 'طراحی نما',
    location: 'مرکز شهر (موقعیت قابل ویرایش)',
    areaPlaceholder: 'مساحت نما: [قابل تکمیل بر اساس پروژه]',
    yearPlaceholder: 'سال اجرا: [قابل ویرایش]',
    shortDescription: 'هماهنگی ریتم بازشوها و اجرای جداره سنگی مدرن در پروژه‌های نوسازی شهری.',
    overview:
      'طراحی نمای این پروژه با هدف ایجاد آرامش بصری در سیمای خیابان و افزایش بهره‌وری انرژی داخلی از طریق جداره‌های عایق دوجداره و سنگ‌های روشن طبیعی شکل گرفت.',
    challenge:
      'نیاز به افزایش نورگیری طبقات همکف بدون کاهش امنیت و حریم خصوصی.',
    solution:
      'تعریف قاب‌های مرتفع شیشه‌ای در طبقه همکف و استفاده از جداره‌های مشبک فلزی برای کنترل تابش مستقیم آفتاب.',
    coverImage: MEDIA_ASSETS.afterFacade,
    gallery: [MEDIA_ASSETS.afterFacade, MEDIA_ASSETS.beforeFacade],
    servicesPerformed: ['اجرای نمای ساختمان', 'بازسازی ساختمان'],
    beforeAfterId: 'urban-facade-renewal',
  },
];

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: '۰۱',
    title: 'تیم مهندسی و اجرایی متخصص',
    description: 'همکاری مستقیم معماران، مهندسان سازه و سرپرستان کارگاه با رویکردی هماهنگ در تمام مراحل پروژه.',
  },
  {
    index: '۰۲',
    title: 'کیفیت متریال و اصالت مصالح',
    description: 'انتخاب دقیق سنگ‌های طبیعی، چوب، فلزات معماری و تجهیزات تاسیساتی استاندارد با دوام بلندمدت.',
  },
  {
    index: '۰۳',
    title: 'توجه وسواس‌گونه به جزئیات',
    description: 'دقت در خطوط درز انقطاع، هم‌ترازی سطوح، جزئیات نور مخفی و کیفیت پرداخت نهایی سطوح.',
  },
  {
    index: '۰۴',
    title: 'مدیریت شفاف و گزارش‌دهی مستمر',
    description: 'شفافیت کامل در برآورد هزینه‌ها، صورت‌وضعیت‌ها و ارائه گزارش‌های دقیق پیشرفت فیزیکی کار.',
  },
  {
    index: '۰۵',
    title: 'پایبندی به برنامه زمان‌بندی',
    description: 'تدوین برنامه زمان‌بندی واقع‌بینانه و مدیریت زنجیره تامین برای تحویل پروژه در موعد مقرر.',
  },
  {
    index: '۰۶',
    title: 'مشاوره فنی و تضمین کیفیت اجرا',
    description: 'همراهی کارفرما از مرحله امکان‌سنجی پیش از خرید یا ساخت تا پشتیبانی و تضمین کیفیت پس از تحویل.',
  },
];

export interface TeamMemberPlaceholder {
  name: string;
  role: string;
  bio: string;
}

export const TEAM_PLACEHOLDERS: TeamMemberPlaceholder[] = [
  {
    name: '[نام و نام خانوادگی مدیر ارشد معماری — قابل ویرایش]',
    role: 'معمار مسئول و مدیر طراحی',
    bio: 'مسئول هدایت کانسپت معماری، کنترل کیفیت زیبایی‌شناختی و انطباق جزئیات اجرایی با نقشه‌های مصوب.',
  },
  {
    name: '[نام و نام خانوادگی مدیر فنی و اجرا — قابل ویرایش]',
    role: 'مدیر پروژه و مهندسی سازه',
    bio: 'نظارت بر عملیات عمرانی، زمان‌بندی کارگاه، هماهنگی پیمانکاران تخصصی و کنترل استانداردهای فنی.',
  },
  {
    name: '[نام و نام خانوادگی سرپرست طراحی داخلی — قابل ویرایش]',
    role: 'معمار داخلی و انتخاب متریال',
    bio: 'طراحی فضاهای داخلی، نورپردازی معماری و تدوین پالت مصالح متناسب با هویت هر پروژه.',
  },
];

export interface ArticleItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  datePlaceholder: string;
  readTime: string;
  coverImage: string;
  content: string[];
}

export const ARTICLES_DATA: ArticleItem[] = [
  {
    id: 'renovation-guide-checklist',
    category: 'راهنمای بازسازی ساختمان',
    title: 'چک‌لیست اصولی پیش از آغاز بازسازی یک ساختمان قدیمی',
    excerpt: 'پیش از تخریب نخستین دیوار، چه بررسی‌های فنی در تاسیسات، سازه و بودجه‌بندی باید انجام شود؟',
    datePlaceholder: 'تاریخ انتشار: [قابل ویرایش]',
    readTime: '۵ دقیقه مطالعه',
    coverImage: MEDIA_ASSETS.afterInterior,
    content: [
      'بازسازی موفق با یک ارزیابی فنی دقیق آغاز می‌شود، نه با انتخاب رنگ دیوار یا مدل کابینت. بررسی سلامت لوله‌کشی‌های آب و فاضلاب، ظرفیت تابلو برق و وضعیت عایق‌کاری بام و سرویس‌ها نخستین گام برای جلوگیری از دوباره‌کاری‌های پرهزینه است.',
      'در گام دوم، تعیین اولویت‌های فضایی و ترسیم نقشه دقیق فاز دو به شما کمک می‌کند پیش از شروع تخریب، برآورد شفافی از حجم مصالح و زمان اجرا داشته باشید.',
      'توصیه می‌شود همیشه بخشی از بودجه را به‌عنوان ذخیره احتیاطی برای موارد پنهان در زیرکار ساختمان در نظر بگیرید و قرارداد اجرا را بر اساس جدول مشخصات فنی مصالح تنظیم کنید.',
    ],
  },
  {
    id: 'choosing-natural-stone-materials',
    category: 'انتخاب مصالح ساختمانی',
    title: 'راهنمای انتخاب سنگ‌های طبیعی برای نما و فضای داخلی',
    excerpt: 'مقایسه فنی سنگ تراورتن، لایم‌استون و مرمریت از نظر جذب آب، ثبات رنگ و کاربرد معماری.',
    datePlaceholder: 'تاریخ انتشار: [قابل ویرایش]',
    readTime: '۶ دقیقه مطالعه',
    coverImage: MEDIA_ASSETS.introDetail,
    content: [
      'انتخاب مصالح ساختمانی مناسب، تعادلی میان زیبایی بصری، دوام اقلیمی و سهولت نگهداری است. سنگ‌های تراورتن فرآوری‌شده به‌دلیل تخلخل کنترل‌شده و چسبندگی بالا، یکی از مطمئن‌ترین گزینه‌ها برای نماهای بیرونی به شمار می‌روند.',
      'در فضاهای داخلی با تردد بالا یا در معرض رطوبت، نحوه پرداخت سطح سنگ (هوند، چرمی یا صیقلی) نقشی تعیین‌کننده در ایمنی لغزش و دوام سطح دارد.',
      'امروزه در اجرای نمای خشک، اسلب‌های سنگی با اسکوپ و اتصالات مکانیکی استاندارد نصب می‌شوند تا علاوه بر کاهش بار مرده سازه، ایمنی کامل در برابر لرزش و انبساط حرارتی تضمین شود.',
    ],
  },
  {
    id: 'modern-minimal-architecture-trends',
    category: 'ترندهای معماری مدرن',
    title: 'معماری آرام و متریال صادق؛ چرا فضاهای مینیمال ماندگارترند؟',
    excerpt: 'چگونه حذف تزئینات زائد و تمرکز بر نور، تناسبات و بافت واقعی مصالح، ارزش بنا را حفظ می‌کند.',
    datePlaceholder: 'تاریخ انتشار: [قابل ویرایش]',
    readTime: '۴ دقیقه مطالعه',
    coverImage: MEDIA_ASSETS.heroPoster,
    content: [
      'جریان‌های گذرای دکوراسیون پس از چند سال خسته‌کننده می‌شوند، اما معماری مبتنی بر تناسبات دقیق، نور طبیعی و مصالح اصیل با گذر زمان زیباتر و ارزشمندتر به نظر می‌رسد.',
      'در رویکرد معاصر، خطوط تمیز سقف، ادغام نورپردازی خطی در ساختار معماری و پنهان‌کردن عناصر تاسیساتی به فضا اجازه می‌دهد نفس بکشد.',
      'وقتی کیفیت اجرا در درزها، لبه‌ها و اتصالات خودنمایی کند، فضا بدون نیاز به عناصر نمایشی پرزرق‌وبرق، حس لوکس و حرفه‌ای را منتقل می‌کند.',
    ],
  },
  {
    id: 'renovation-cost-management',
    category: 'مدیریت هزینه‌های ساخت',
    title: 'عوامل کلیدی در برآورد و کنترل هزینه‌های ساخت‌وساز و نوسازی',
    excerpt: 'چگونه نقشه‌های اجرایی دقیق و زمان‌بندی خرید مصالح از انحراف بودجه پروژه جلوگیری می‌کنند؟',
    datePlaceholder: 'تاریخ انتشار: [قابل ویرایش]',
    readTime: '۵ دقیقه مطالعه',
    coverImage: MEDIA_ASSETS.afterFacade,
    content: [
      'اصلی‌ترین دلیل افزایش هزینه در پروژه‌های ساختمانی، تغییرات تصمیم‌گیری در حین اجرا و نبود نقشه‌های جزئیات پیش از شروع کار است.',
      'تدوین متره و برآورد دقیق بر اساس نقشه‌های مصوب، امکان خرید به‌موقع مصالح اصلی و هماهنگی منظم اکیپ‌های اجرایی را فراهم می‌آورد.',
      'همکاری با تیم مدیریت پروژه شفاف به کارفرما امکان می‌دهد در هر مرحله تصویر دقیقی از هزینه‌کرد و پیشرفت واقعی پروژه داشته باشد.',
    ],
  },
];
