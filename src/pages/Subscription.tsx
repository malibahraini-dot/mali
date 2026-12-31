import React from "react";
import {
  Crown,
  Check,
  X,
  CreditCard,
  Shield,
  Zap,
  Star,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Subscription() {
  const { user, upgradeToPro } = useAuth();

  const features = {
    free: [
      { text: "دسترسی به قوانین پایه", available: true },
      { text: "تقویم مالی محدود", available: true },
      { text: "آموزش‌های مقدماتی", available: true },
      { text: "چت‌باکس پرسش و پاسخ", available: true },
      { text: "قوانین تخصصی و پیشرفته", available: false },
      { text: "تقویم کامل با تمام رویدادها", available: false },
      { text: "آموزش‌های پیشرفته و تخصصی", available: false },
      { text: "پشتیبانی اولویت‌دار", available: false },
      { text: "به‌روزرسانی خودکار قوانین", available: false },
      { text: "گزارش‌های تحلیلی", available: false },
    ],
    pro: [
      { text: "دسترسی به قوانین پایه", available: true },
      { text: "تقویم مالی محدود", available: true },
      { text: "آموزش‌های مقدماتی", available: true },
      { text: "چت‌باکس پرسش و پاسخ", available: true },
      { text: "قوانین تخصصی و پیشرفته", available: true },
      { text: "تقویم کامل با تمام رویدادها", available: true },
      { text: "آموزش‌های پیشرفته و تخصصی", available: true },
      { text: "پشتیبانی اولویت‌دار", available: true },
      { text: "به‌روزرسانی خودکار قوانین", available: true },
      { text: "گزارش‌های تحلیلی", available: true },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Crown size={32} className="text-amber-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800">
          اشتراک ویژه پرو
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          با خرید اشتراک ویژه، به تمام امکانات و محتوای تخصصی دسترسی پیدا کنید
        </p>
      </div>

      {/* Current Status */}
      {user?.isPro && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-8 text-center">
          <Check size={32} className="text-emerald-600 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-emerald-800">
            شما اشتراک ویژه فعال دارید!
          </h2>
          <p className="text-sm text-emerald-600 mt-2">
            تاریخ انقضا:{" "}
            {user.subscriptionEnd
              ? new Date(user.subscriptionEnd).toLocaleDateString("fa-IR")
              : "نامشخص"}
          </p>
        </div>
      )}

      {/* Pricing Card */}
      {!user?.isPro && (
        <div className="bg-white rounded-2xl border-2 border-amber-300 shadow-xl shadow-amber-100 p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-4 left-4 bg-amber-500 text-white text-xs px-3 py-1 rounded-full font-medium">
            پیشنهاد ویژه
          </div>
          
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              اشتراک ماهانه پرو
            </h2>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-4xl font-bold text-emerald-600">
                ۱۴۹,۰۰۰
              </span>
              <span className="text-gray-500 text-sm">تومان / ماهانه</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              یا ۱,۴۹۰,۰۰۰ تومان سالانه (۲ ماه رایگان)
            </p>
          </div>

          <button
            onClick={upgradeToPro}
            className="w-full bg-gradient-to-l from-amber-500 to-amber-600 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-200 flex items-center justify-center gap-2 mb-6"
          >
            <CreditCard size={20} />
            <span>خرید اشتراک ویژه</span>
          </button>

          <div className="flex items-center justify-center gap-4 text-xs text-gray-500 mb-6">
            <span className="flex items-center gap-1">
              <Shield size={12} />
              پرداخت امن
            </span>
            <span className="flex items-center gap-1">
              <Zap size={12} />
              فعال‌سازی فوری
            </span>
            <span className="flex items-center gap-1">
              <Star size={12} />
              ضمانت بازگشت وجه
            </span>
          </div>

          {/* Features Comparison */}
          <div className="border-t border-gray-100 pt-6">
            <h3 className="text-sm font-bold text-gray-800 mb-4 text-center">
              مقایسه امکانات
            </h3>
            <div className="grid grid-cols-3 gap-2 text-xs font-medium text-gray-500 mb-3">
              <span>امکانات</span>
              <span className="text-center">رایگان</span>
              <span className="text-center text-amber-600">پرو ⭐</span>
            </div>
            <div className="space-y-2">
              {features.free.map((feature, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 gap-2 items-center py-2 border-b border-gray-50"
                >
                  <span className="text-xs text-gray-700">{feature.text}</span>
                  <div className="flex justify-center">
                    {features.free[index].available ? (
                      <Check size={14} className="text-green-500" />
                    ) : (
                      <X size={14} className="text-gray-300" />
                    )}
                  </div>
                  <div className="flex justify-center">
                    {features.pro[index].available ? (
                      <Check size={14} className="text-emerald-500" />
                    ) : (
                      <X size={14} className="text-gray-300" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FAQ */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          سؤالات متداول درباره اشتراک
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-800">
              آیا امکان لغو اشتراک وجود دارد؟
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              بله، شما می‌توانید در هر زمان اشتراک خود را لغو کنید. تا پایان دوره پرداخت‌شده، دسترسی شما حفظ خواهد شد.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-800">
              آیا ضمانت بازگشت وجه وجود دارد؟
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              بله، تا ۷ روز پس از خرید، در صورت عدم رضایت، مبلغ به طور کامل بازگردانده می‌شود.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-800">
              روش‌های پرداخت چیست؟
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              پرداخت از طریق درگاه بانکی، کارت به کارت و کیف پول الکترونیکی امکان‌پذیر است.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
