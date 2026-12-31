export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: "deadline" | "report" | "meeting" | "audit" | "tax";
  description: string;
  isPro: boolean;
}

export const calendarEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "آخرین مهلت ارسال گزارش ماهانه",
    date: "2026-01-29",
    type: "report",
    description: "ارسال گزارش عملکرد مالی ماهانه به شورای شهر",
    isPro: false,
  },
  {
    id: "2",
    title: "پرداخت حق بیمه کارکنان",
    date: "2026-01-30",
    type: "tax",
    description: "آخرین مهلت پرداخت حق بیمه تأمین اجتماعی کارکنان",
    isPro: false,
  },
  {
    id: "3",
    title: "تسویه تنخواه گردان",
    date: "2026-01-31",
    type: "deadline",
    description: "تسویه حساب تنخواه گردان پایان ماه",
    isPro: false,
  },
  {
    id: "4",
    title: "ارسال اظهارنامه مالیات بر ارزش افزوده",
    date: "2026-02-15",
    type: "tax",
    description: "آخرین مهلت ارسال اظهارنامه فصلی مالیات بر ارزش افزوده",
    isPro: true,
  },
  {
    id: "5",
    title: "جلسه شورای مالی شهرداری",
    date: "2026-02-01",
    type: "meeting",
    description: "بررسی عملکرد مالی ماه گذشته و برنامه‌ریزی ماه جدید",
    isPro: false,
  },
  {
    id: "6",
    title: "تهیه تراز آزمایشی سه‌ماهه",
    date: "2026-03-31",
    type: "report",
    description: "تهیه و ارسال تراز آزمایشی پایان فصل",
    isPro: true,
  },
  {
    id: "7",
    title: "حسابرسی داخلی سالانه",
    date: "2026-04-01",
    type: "audit",
    description: "شروع فرآیند حسابرسی داخلی سالانه",
    isPro: true,
  },
  {
    id: "8",
    title: "تدوین بودجه سال آینده",
    date: "2026-09-01",
    type: "meeting",
    description: "شروع فرآیند تدوین بودجه پیشنهادی سال مالی بعد",
    isPro: true,
  },
  {
    id: "9",
    title: "ارسال صورت‌های مالی سالانه",
    date: "2026-04-20",
    type: "report",
    description: "ارسال صورت‌های مالی سالانه به سازمان شهرداری‌ها",
    isPro: true,
  },
  {
    id: "10",
    title: "پرداخت مالیات حقوق",
    date: "2026-02-22",
    type: "tax",
    description: "آخرین مهلت پرداخت مالیات حقوق ماهانه",
    isPro: false,
  },
  {
    id: "11",
    title: "انبارگردانی سالانه",
    date: "2026-03-20",
    type: "audit",
    description: "انجام انبارگردانی سالانه و تطبیق موجودی",
    isPro: true,
  },
  {
    id: "12",
    title: "بستن حساب‌های موقت",
    date: "2026-03-29",
    type: "deadline",
    description: "بستن حساب‌های موقت و انتقال به حساب‌های دائم",
    isPro: true,
  },
];

export const eventTypeLabels: Record<string, string> = {
  deadline: "مهلت قانونی",
  report: "گزارش‌دهی",
  meeting: "جلسه",
  audit: "حسابرسی",
  tax: "مالیات و بیمه",
};

export const eventTypeColors: Record<string, string> = {
  deadline: "bg-red-100 text-red-800 border-red-300",
  report: "bg-blue-100 text-blue-800 border-blue-300",
  meeting: "bg-green-100 text-green-800 border-green-300",
  audit: "bg-purple-100 text-purple-800 border-purple-300",
  tax: "bg-yellow-100 text-yellow-800 border-yellow-300",
};
