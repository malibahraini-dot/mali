import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Calendar,
  GraduationCap,
  Crown,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { calendarEvents } from "../data/calendar";
import { rules } from "../data/rules";
import { tutorials } from "../data/tutorials";

export default function Dashboard() {
  const { user } = useAuth();

  const today = new Date().toISOString().split("T")[0];
  const upcomingEvents = calendarEvents
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  const freeRulesCount = rules.filter((r) => !r.isPro).length;
  const proRulesCount = rules.filter((r) => r.isPro).length;
  const freeTutorialsCount = tutorials.filter((t) => !t.isPro).length;
  const proTutorialsCount = tutorials.filter((t) => t.isPro).length;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-gradient-to-l from-emerald-600 to-emerald-700 rounded-2xl p-6 lg:p-8 text-white mb-8 shadow-xl shadow-emerald-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">
              سلام، {user?.name || "کاربر گرامی"} 👋
            </h1>
            <p className="text-emerald-100">
              به سامانه امور مالی و ذیحسابی شهرداری خوش آمدید
            </p>
          </div>
          {!user?.isPro && (
            <Link
              to="/subscription"
              className="bg-white/20 backdrop-blur-sm border border-white/30 px-5 py-3 rounded-xl text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-2"
            >
              <Crown size={16} />
              <span>ارتقا به نسخه ویژه</span>
            </Link>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpen size={18} className="text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">قوانین و مقررات</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">
            {freeRulesCount + proRulesCount}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {freeRulesCount} رایگان | {proRulesCount} ویژه
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar size={18} className="text-green-600" />
            </div>
            <span className="text-sm text-gray-500">رویدادهای پیش‌رو</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">
            {upcomingEvents.length}
          </p>
          <p className="text-xs text-gray-400 mt-1">در هفته‌های آینده</p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <GraduationCap size={18} className="text-purple-600" />
            </div>
            <span className="text-sm text-gray-500">آموزش‌ها</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">
            {freeTutorialsCount + proTutorialsCount}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {freeTutorialsCount} رایگان | {proTutorialsCount} ویژه
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={18} className="text-amber-600" />
            </div>
            <span className="text-sm text-gray-500">وضعیت اشتراک</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">
            {user?.isPro ? "ویژه" : "رایگان"}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {user?.isPro ? "دسترسی کامل" : "دسترسی محدود"}
          </p>
        </div>
      </div>

      {/* Quick Access & Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Access */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <CheckCircle size={20} className="text-emerald-600" />
            دسترسی سریع
          </h2>
          <div className="space-y-3">
            <Link
              to="/rules"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <BookOpen size={18} className="text-emerald-600" />
                <span className="text-sm font-medium text-gray-700">
                  مشاهده قوانین مالی
                </span>
              </div>
              <ArrowLeft
                size={16}
                className="text-gray-400 group-hover:text-emerald-600"
              />
            </Link>
            <Link
              to="/calendar"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-emerald-600" />
                <span className="text-sm font-medium text-gray-700">
                  تقویم مالی
                </span>
              </div>
              <ArrowLeft
                size={16}
                className="text-gray-400 group-hover:text-emerald-600"
              />
            </Link>
            <Link
              to="/tutorials"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <GraduationCap size={18} className="text-emerald-600" />
                <span className="text-sm font-medium text-gray-700">
                  آموزش‌های حسابداری
                </span>
              </div>
              <ArrowLeft
                size={16}
                className="text-gray-400 group-hover:text-emerald-600"
              />
            </Link>
            <Link
              to="/subscription"
              className="flex items-center justify-between p-4 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors group border border-amber-200"
            >
              <div className="flex items-center gap-3">
                <Crown size={18} className="text-amber-600" />
                <span className="text-sm font-medium text-amber-700">
                  ارتقا به اشتراک ویژه
                </span>
              </div>
              <ArrowLeft
                size={16}
                className="text-amber-400 group-hover:text-amber-600"
              />
            </Link>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertTriangle size={20} className="text-amber-500" />
            رویدادهای پیش‌رو
          </h2>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs text-emerald-600 font-medium">
                    {new Date(event.date).toLocaleDateString("fa-IR", {
                      month: "short",
                    })}
                  </span>
                  <span className="text-sm font-bold text-emerald-700">
                    {new Date(event.date).toLocaleDateString("fa-IR", {
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {event.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {event.description}
                  </p>
                </div>
                {event.isPro && (
                  <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full flex-shrink-0">
                    ویژه
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
