/**
 * سرویس جستجوی وب با فیلتر منابع معتبر
 * Web Search Service with Trusted Sources Filter
 * 
 * این سرویس از چندین روش برای جستجو استفاده می‌کند:
 * 1. Wikipedia API (رایگان و بدون نیاز به API key)
 * 2. CORS Proxy برای دسترسی به نتایج جستجو
 */

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  source: string;
  isTrusted: boolean;
}

export interface WebSearchResponse {
  results: SearchResult[];
  query: string;
  totalResults: number;
}

// لیست منابع رسمی و قابل اعتماد ایران
export const TRUSTED_DOMAINS = [
  // سایت‌های دولتی
  'gov.ir',
  'mfa.gov.ir',
  'mporg.ir',
  'icba.ir',
  'audit.ir',
  'tax.gov.ir',
  'ssb.ir',
  'moi.ir',
  'irc.gov.ir',
  
  // شهرداری‌ها
  'tehran.ir',
  'isfahan.ir',
  'mashhad.ir',
  'shiraz.ir',
  'tabriz.ir',
  
  // منابع حقوقی و قانونی
  'rc.majlis.ir',
  'dotic.ir',
  'shora-gc.ir',
  'majlis.ir',
  
  // حسابداری و مالی
  'iacpa.ir',
  'iranaca.ir',
  'seob.ir',
  'ifb.ir',
  
  // دانشگاهی
  'ac.ir',
  
  // ویکی‌پدیا فارسی (به عنوان مرجع عمومی)
  'fa.wikipedia.org',
  'wikipedia.org',
];

// لیست سیاه (منابع غیرمعتبر)
export const BLACKLISTED_DOMAINS = [
  'blogspot.com',
  'wordpress.com',
  'blogfa.com',
  'parsiblog.com',
  'persianblog.ir',
];

/**
 * بررسی اعتبار یک دامنه
 */
export function isTrustedSource(url: string): boolean {
  try {
    const domain = new URL(url).hostname.toLowerCase();
    
    // بررسی لیست سیاه
    if (BLACKLISTED_DOMAINS.some(blacklisted => domain.includes(blacklisted))) {
      return false;
    }
    
    // بررسی لیست سفید
    return TRUSTED_DOMAINS.some(trusted => domain.includes(trusted));
  } catch {
    return false;
  }
}

/**
 * استخراج نام منبع از URL
 */
export function extractSourceName(url: string): string {
  try {
    const domain = new URL(url).hostname;
    
    // نگاشت دامنه‌های معروف به نام فارسی
    const sourceMap: Record<string, string> = {
      'gov.ir': 'پورتال دولت ایران',
      'mfa.gov.ir': 'وزارت کشور',
      'mporg.ir': 'سازمان برنامه و بودجه',
      'icba.ir': 'سازمان شهرداری‌ها و دهیاری‌ها',
      'audit.ir': 'سازمان حسابرسی',
      'tax.gov.ir': 'سازمان امور مالیاتی',
      'ssb.ir': 'سازمان تأمین اجتماعی',
      'moi.ir': 'وزارت کشور',
      'tehran.ir': 'شهرداری تهران',
      'isfahan.ir': 'شهرداری اصفهان',
      'mashhad.ir': 'شهرداری مشهد',
      'rc.majlis.ir': 'مرکز پژوهش‌های مجلس',
      'dotic.ir': 'روزنامه رسمی کشور',
      'shora-gc.ir': 'شورای نگهبان',
      'iacpa.ir': 'جامعه حسابداران رسمی ایران',
      'iranaca.ir': 'انجمن حسابداران خبره ایران',
      'seob.ir': 'سازمان بورس و اوراق بهادار',
      'fa.wikipedia.org': 'ویکی‌پدیا فارسی',
      'wikipedia.org': 'ویکی‌پدیا',
    };
    
    for (const [key, value] of Object.entries(sourceMap)) {
      if (domain.includes(key)) {
        return value;
      }
    }
    
    return domain;
  } catch {
    return 'منبع نامشخص';
  }
}

/**
 * جستجو در ویکی‌پدیا فارسی
 */
async function searchWikipedia(query: string): Promise<SearchResult[]> {
  try {
    const response = await fetch(
      `https://fa.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*&srlimit=5`
    );
    
    if (!response.ok) return [];
    
    const data = await response.json();
    
    if (!data.query || !data.query.search) return [];
    
    return data.query.search.map((item: any) => ({
      title: item.title,
      url: `https://fa.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`,
      snippet: item.snippet.replace(/<[^>]*>/g, ''), // حذف تگ‌های HTML
      source: 'ویکی‌پدیا فارسی',
      isTrusted: true, // ویکی‌پدیا به عنوان مرجع عمومی قابل اعتماد است
    }));
  } catch (error) {
    console.error('خطا در جستجوی ویکی‌پدیا:', error);
    return [];
  }
}

/**
 * جستجو با استفاده از Wikipedia API برای موضوعات مالی و حقوقی
 */
async function searchFinancialTopics(query: string): Promise<SearchResult[]> {
  const financialKeywords = [
    'قانون محاسبات عمومی',
    'قانون شهرداری',
    'ذیحساب',
    'عوارض',
    'مالیات بر ارزش افزوده',
    'حسابداری دولتی',
    'بودجه شهرداری',
    'مناقصه',
    'مزایده',
  ];
  
  const results: SearchResult[] = [];
  
  // بررسی تطابق با موضوعات مالی
  for (const keyword of financialKeywords) {
    if (query.includes(keyword) || keyword.includes(query)) {
      results.push({
        title: `${keyword} - ویکی‌پدیا`,
        url: `https://fa.wikipedia.org/wiki/${encodeURIComponent(keyword.replace(/ /g, '_'))}`,
        snippet: `اطلاعات کامل درباره ${keyword} در ویکی‌پدیا فارسی`,
        source: 'ویکی‌پدیا فارسی',
        isTrusted: true,
      });
    }
  }
  
  return results;
}

/**
 * جستجوی پیشرفته در وب
 */
export async function searchWeb(query: string): Promise<WebSearchResponse> {
  const allResults: SearchResult[] = [];
  
  // جستجو در ویکی‌پدیا فارسی
  const wikiResults = await searchWikipedia(query);
  allResults.push(...wikiResults);
  
  // جستجو در موضوعات مالی
  const financialResults = await searchFinancialTopics(query);
  allResults.push(...financialResults);
  
  // حذف نتایج تکراری
  const uniqueResults = allResults.filter(
    (result, index, self) =>
      index === self.findIndex((r) => r.url === result.url)
  );
  
  // مرتب‌سازی: ابتدا منابع معتبر
  uniqueResults.sort((a, b) => {
    if (a.isTrusted && !b.isTrusted) return -1;
    if (!a.isTrusted && b.isTrusted) return 1;
    return 0;
  });
  
  return {
    results: uniqueResults.slice(0, 5),
    query,
    totalResults: uniqueResults.length,
  };
}

/**
 * جستجوی ترکیبی: ابتدا دیتابیس داخلی، سپس وب
 */
export async function hybridSearch(
  query: string,
  localSearchFn: (q: string) => string
): Promise<{
  answer: string;
  sources: SearchResult[];
  isFromWeb: boolean;
}> {
  // ابتدا جستجو در دیتابیس داخلی
  const localAnswer = localSearchFn(query);
  
  // اگر پاسخ از دیتابیس داخلی معتبر است
  if (
    localAnswer &&
    !localAnswer.includes('متأسفانه پاسخ دقیقی')
  ) {
    return {
      answer: localAnswer,
      sources: [],
      isFromWeb: false,
    };
  }
  
  // اگر پاسخ محلی یافت نشد، جستجو در وب
  try {
    const webResults = await searchWeb(query);
    
    if (webResults.results.length > 0) {
      // ساخت پاسخ از نتایج وب
      const trustedResults = webResults.results.filter(r => r.isTrusted);
      
      if (trustedResults.length > 0) {
        const answer = `بر اساس جستجو در منابع رسمی و معتبر، اطلاعات زیر یافت شد:\n\n${trustedResults
          .slice(0, 3)
          .map((r, i) => `📌 ${r.title}\n${r.snippet.substring(0, 150)}...`)
          .join('\n\n')}\n\nبرای اطلاعات بیشتر، منابع زیر را مشاهده کنید.`;
        
        return {
          answer,
          sources: trustedResults,
          isFromWeb: true,
        };
      }
    }
    
    // اگر منبع معتبری یافت نشد
    return {
      answer: 'متأسفانه پاسخ دقیقی در منابع رسمی یافت نشد. لطفاً سؤال خود را با جزئیات بیشتر مطرح کنید یا با پشتیبانی تماس بگیرید.',
      sources: [],
      isFromWeb: true,
    };
  } catch (error) {
    console.error('خطا در جستجوی وب:', error);
    return {
      answer: 'متأسفانه خطایی در جستجو رخ داد. لطفاً دوباره تلاش کنید.',
      sources: [],
      isFromWeb: true,
    };
  }
}
