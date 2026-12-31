import React, { useState } from "react";
import { Calendar as CalendarIcon, Lock, Crown } from "lucide-react";
import {
  calendarEvents,
  eventTypeLabels,
  eventTypeColors,
  CalendarEvent,
} from "../data/calendar";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function CalendarPage() {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const { user } = useAuth();

  const months = [
    "ژانویه", "فوریه", "مارس", "آوریل", "مه", "ژوئن",
    "ژوئیه", "اوت", "سپتامبر", "اکتبر", "نوامبر", "دسامبر",
  ];

  const monthEvents = calendarEvents.filter((event) => {
    const eventDate = new Date(event.date);
    return (
      eventDate.getMonth() === selectedMonth &&
      eventDate.getFullYear() === selectedYear
    );
  });

  const prevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  const nextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
          <CalendarIcon size={28} className="text-emerald-600" />
          تقویم مالی شهرداری
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          تاریخ‌های مهم مالی، مهلت‌های قانونی و رویدادهای حسابداری
        </p>
      </div>

      {/* Month Navigation */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
          >
            ← بعدی
          </button>
          <h2 className="text-lg font-bold text-gray-800">
            {months[selectedMonth]} {selectedYear}
          </h2>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
          >
            قبلی →
          </button>
        </div>
      </div>

      {/* Event Type Legend */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">راهنمای رنگ‌ها:</h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(eventTypeLabels).map(([type, label]) => (
            <span
              key={type}
              className={`text-xs px-3 py-1 rounded-full border ${eventTypeColors[type]}`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        {monthEvents.length > 0 ? (
          monthEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isPro={!!user?.isPro}
            />
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
            <CalendarIcon size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">رویدادی در این ماه ثبت نشده است</p>
          </div>
        )}
      </div>

      {/* All Events */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          تمام رویدادهای سال
        </h2>
        <div className="space-y-2">
          {calendarEvents
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((event) => (
              <div
                key={event.id}
                className={`flex items-center gap-3 p-3 rounded-xl border ${
                  event.isPro && !user?.isPro
                    ? "bg-amber-50/50 border-amber-200"
                    : "bg-white border-gray-100"
                }`}
              >
                <div className="w-16 text-center flex-shrink-0">
                  <p className="text-xs text-gray-500">
                    {new Date(event.date).toLocaleDateString("fa-IR", {
                      month: "short",
                    })}
                  </p>
                  <p className="text-sm font-bold text-gray-800">
                    {new Date(event.date).toLocaleDateString("fa-IR", {
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {event.title}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full border ${eventTypeColors[event.type]}`}
                >
                  {eventTypeLabels[event.type]}
                </span>
                {event.isPro && !user?.isPro && (
                  <Lock size={14} className="text-amber-500 flex-shrink-0" />
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

function EventCard({
  event,
  isPro,
}: {
  event: CalendarEvent;
  isPro: boolean;
}) {
  const isLocked = event.isPro && !isPro;

  return (
    <div
      className={`bg-white rounded-xl border shadow-sm p-4 ${
        isLocked ? "border-amber-200" : "border-gray-100"
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 bg-emerald-100 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
          <span className="text-xs text-emerald-600">
            {new Date(event.date).toLocaleDateString("fa-IR", {
              month: "short",
            })}
          </span>
          <span className="text-lg font-bold text-emerald-700">
            {new Date(event.date).toLocaleDateString("fa-IR", {
              day: "numeric",
            })}
          </span>
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-medium text-gray-800">
              {event.title}
            </h3>
            <span
              className={`text-xs px-2 py-1 rounded-full border flex-shrink-0 ${eventTypeColors[event.type]}`}
            >
              {eventTypeLabels[event.type]}
            </span>
          </div>
          {isLocked ? (
            <div className="mt-3 bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-center gap-2">
              <Lock size={14} className="text-amber-500" />
              <span className="text-xs text-amber-700">
                محتوای ویژه -{" "}
                <Link to="/subscription" className="font-medium underline">
                  خرید اشتراک
                </Link>
              </span>
            </div>
          ) : (
            <p className="text-xs text-gray-500 mt-2">{event.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}
