export const LANGS = ['fa', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const dir = (l: Lang) => (l === 'fa' ? 'rtl' : 'ltr');

export const SITE = {
  url: 'https://example.com', // TODO real domain
  name: { fa: 'تراز', en: 'Taraz' }, // TODO placeholder name
  // TODO: put the real store links here
  links: { android: '#', ios: '#' },
  ogDefault: '/og-default.png', // TODO add a 1200x630 image to /public
};

export const t = {
  fa: {
    locale: 'fa_IR', htmlLang: 'fa', switchTo: 'English', switchLabel: 'Switch to English',
    tagline: 'مدیریت مالی شخصی، آفلاین و خصوصی',
    metaDesc: 'اپ مدیریت مالی شخصی برای ثبت هزینه و درآمد، حساب‌ها، بودجه، دارایی‌ها و ارزش خالص. بدون ثبت‌نام، بدون اینترنت، با تقویم جلالی و ریال و تومان.',
    nav: { features: 'امکانات', how: 'شروع کار', blog: 'وبلاگ', faq: 'سؤالات متداول' },
    skip: 'پرش به محتوا',
    dl: { android: 'دانلود برای اندروید', ios: 'دانلود برای iOS', short: 'دانلود', note: 'رایگان برای شروع. بدون ثبت‌نام.' },
    hero: {
      h1: 'همهٔ پولت، یک‌جا و روشن',
      sub: 'حساب‌ها، هزینه‌ها، درآمدها و دارایی‌هایت را ثبت کن و ارزش خالصت را ببین. بدون ثبت‌نام، بدون اینترنت و بدون ارسال داده به جایی.',
      chips: ['آفلاین', 'بدون ثبت‌نام', 'تقویم جلالی'],
    },
    phone: { label: 'ارزش خالص', unit: 'میلیون تومان', rows: [['بانک', '۱۲۰', 'teal'], ['طلا', '۲۱۵', 'amber'], ['سهام', '۹۸', 'violet'], ['نقد', '۴۹', 'coral']], month: 'آذر' },
    trust: [
      ['روی گوشی می‌ماند', 'پایگاه داده فقط روی دستگاه توست. هیچ حساب کاربری لازم نیست.'],
      ['بدون ورود به بانک', 'رمز یا اطلاعات کارت وارد نمی‌شود. خودت ثبت می‌کنی، خودت کنترل می‌کنی.'],
      ['ریال و تومان جدا از هم', 'تبدیل همیشه صریح است: ۱ تومان = ۱۰ ریال.'],
    ],
    featuresTitle: 'از خرج روزانه تا ثروت کل',
    featuresSub: 'ساده برای استفادهٔ هر روز، دقیق وقتی گزارش لازم داری.',
    bento: {
      accounts: ['حساب‌ها', 'بانک، نقد، پس‌انداز و کیف پول. هر حساب یک ارز، جابه‌جایی بین حساب‌ها بدون خرج یا درآمد حساب شدن.', [['ملت', '۳۲٫۵', 'sky'], ['نقد', '۴٫۲', 'teal'], ['پس‌انداز', '۸۰', 'violet']]],
      split: ['هزینه‌ها و تقسیم دسته‌بندی', 'یک فاکتور را بین چند دسته تقسیم کن؛ جمع، همیشه دقیقاً برابر مبلغ کل است.', [['خوراک', 'teal', 46], ['خانه', 'amber', 30], ['حمل‌ونقل', 'coral', 24]]],
      budget: ['بودجه', 'بودجهٔ ماهانه و دسته‌ای، با وضعیت پیشرفت و هشدار عبور از سقف.', '۷۲٪'],
      portfolio: ['دارایی‌ها', 'طلا، سهام، صندوق، ارز دیجیتال، ارز، ملک، خودرو و دارایی‌های دلخواه.', ['طلا', 'سهام', 'صندوق', 'ارز دیجیتال', 'ارز', 'ملک', 'خودرو']],
      networth: ['ارزش خالص', 'دارایی منهای بدهی، با نرخ و قیمت‌هایی که خودت وارد کرده‌ای. تصویر گذشته هرگز بازنویسی نمی‌شود.'],
      backup: ['پشتیبان‌گیری', 'نسخهٔ پشتیبان را در جایی که خودت انتخاب می‌کنی ذخیره کن و هر زمان بازگردانی کن.'],
    },
    howTitle: 'سه قدم تا تصویر کامل',
    steps: [
      ['حساب‌هایت را بساز', 'موجودی اولیهٔ بانک، نقد و پس‌انداز را وارد کن.'],
      ['هر خرج و درآمد را ثبت کن', 'چند ثانیه با دکمهٔ افزودن سریع.'],
      ['وضعیت را ببین', 'موجودی، بودجه و ارزش خالص هر لحظه به‌روز است.'],
    ],
    blogTitle: 'تازه‌ترین مطالب', blogAll: 'همهٔ مطالب', blogHead: 'وبلاگ',
    blogSub: 'راهنما و یادداشت دربارهٔ بودجه، پس‌انداز و دارایی‌ها.',
    read: 'مطالعه', minutes: 'دقیقه مطالعه', back: 'بازگشت به وبلاگ', related: 'مطالب بیشتر',
    faqTitle: 'سؤالات متداول',
    faq: [
      ['برای استفاده باید ثبت‌نام کنم؟', 'نه. اپ بدون حساب کاربری و بدون اینترنت کار می‌کند.'],
      ['داده‌هایم کجا ذخیره می‌شود؟', 'فقط روی گوشی خودت. نسخهٔ پشتیبان را هم خودت در جایی که می‌خواهی ذخیره می‌کنی.'],
      ['آیا به حساب بانکی من وصل می‌شود؟', 'نه. اپ بانک، کارگزاری یا درگاه پرداخت نیست و اطلاعات ورود بانکی نمی‌گیرد.'],
      ['تقویم جلالی و تومان پشتیبانی می‌شود؟', 'بله. تقویم جلالی پیش‌فرض است، میلادی اختیاری است. ریال و تومان صریح و جدا از هم مدیریت می‌شوند.'],
      ['قیمت دارایی‌ها خودکار به‌روز می‌شود؟', 'در نسخهٔ اول ارزش دارایی‌ها و نرخ ارز را خودت وارد می‌کنی تا همیشه منبع آن مشخص باشد.'],
    ],
    cta: { h: 'امروز دفتر مالی‌ات را شروع کن', p: 'چند دقیقه کافی است تا اولین تصویر کامل از پولت را ببینی.' },
    footer: { rights: 'همهٔ حقوق محفوظ است.', note: 'این اپ بانک، کارگزار یا مشاور سرمایه‌گذاری نیست.' },
    notFound: 'صفحه پیدا نشد',
  },
  en: {
    locale: 'en_US', htmlLang: 'en', switchTo: 'فارسی', switchLabel: 'تغییر به فارسی',
    tagline: 'Private, offline personal finance',
    metaDesc: 'Personal finance app to track spending, income, accounts, budgets, assets and net worth. No sign-up, works offline, with Jalali calendar and Rial/Toman support.',
    nav: { features: 'Features', how: 'Get started', blog: 'Blog', faq: 'FAQ' },
    skip: 'Skip to content',
    dl: { android: 'Get it for Android', ios: 'Get it for iOS', short: 'Download', note: 'Free to start. No sign-up.' },
    hero: {
      h1: 'All your money, in one clear view',
      sub: 'Record accounts, spending, income and assets, then see your net worth. No sign-up, no internet needed, and your data goes nowhere.',
      chips: ['Offline', 'No sign-up', 'Jalali calendar'],
    },
    phone: { label: 'Net worth', unit: 'M toman', rows: [['Bank', '120', 'teal'], ['Gold', '215', 'amber'], ['Stocks', '98', 'violet'], ['Cash', '49', 'coral']], month: 'Dec' },
    trust: [
      ['Stays on your phone', 'The database lives on your device. No account required.'],
      ['No bank login', 'No passwords or card details. You record it, you stay in control.'],
      ['Rial and Toman kept apart', 'Conversion is always explicit: 1 Toman = 10 Rial.'],
    ],
    featuresTitle: 'From daily spending to total wealth',
    featuresSub: 'Simple enough for every day, precise when you need a report.',
    bento: {
      accounts: ['Accounts', 'Bank, cash, savings and wallets. One currency per account, and transfers never count as spending or income.', [['Mellat', '32.5', 'sky'], ['Cash', '4.2', 'teal'], ['Savings', '80', 'violet']]],
      split: ['Expenses and split categories', 'Split one receipt across categories. The parts always add up to the exact total.', [['Food', 'teal', 46], ['Home', 'amber', 30], ['Transport', 'coral', 24]]],
      budget: ['Budgets', 'Monthly and per-category budgets with progress and an over-budget state.', '72%'],
      portfolio: ['Assets', 'Gold, stocks, funds, crypto, currency, property, vehicles and custom assets.', ['Gold', 'Stocks', 'Funds', 'Crypto', 'Currency', 'Property', 'Vehicles']],
      networth: ['Net worth', 'Assets minus liabilities, using the rates and prices you entered. Past snapshots are never rewritten.'],
      backup: ['Backup', 'Save a backup to a place you choose and restore it any time.'],
    },
    howTitle: 'Three steps to the full picture',
    steps: [
      ['Create your accounts', 'Enter opening balances for bank, cash and savings.'],
      ['Record every expense and income', 'A few seconds with the quick-add button.'],
      ['See where you stand', 'Balances, budgets and net worth stay current.'],
    ],
    blogTitle: 'Latest articles', blogAll: 'All articles', blogHead: 'Blog',
    blogSub: 'Guides and notes on budgeting, saving and assets.',
    read: 'Read', minutes: 'min read', back: 'Back to blog', related: 'More articles',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Do I need to sign up?', 'No. The app works without an account and without internet.'],
      ['Where is my data stored?', 'Only on your phone. Backups are saved wherever you choose.'],
      ['Does it connect to my bank account?', 'No. It is not a bank, broker or payment app, and it never asks for banking credentials.'],
      ['Does it support the Jalali calendar and Toman?', 'Yes. Jalali is the default, Gregorian is optional. Rial and Toman are handled explicitly and kept separate.'],
      ['Are asset prices updated automatically?', 'In the first version you enter asset values and exchange rates yourself, so the source is always clear.'],
    ],
    cta: { h: 'Start your money ledger today', p: 'A few minutes is enough to see your first complete picture.' },
    footer: { rights: 'All rights reserved.', note: 'Not a bank, broker or investment adviser.' },
    notFound: 'Page not found',
  },
} as const;

export const fmtDate = (d: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR-u-ca-persian' : 'en-US', { dateStyle: 'long' }).format(d);
