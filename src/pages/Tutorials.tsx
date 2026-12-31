import React, { useState } from "react";
import {
  GraduationCap,
  Clock,
  Lock,
  Crown,
  Search,
  Play,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { tutorials, tutorialCategories, Tutorial } from "../data/tutorials";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Tutorials() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [selectedLevel, setSelectedLevel] = useState("همه");
  const [expandedTutorial, setExpandedTutorial] = useState<string | null>(null);
  const { user } = useAuth();

  const filteredTutorials = tutorials.filter((tutorial) => {
    const matchesSearch =
      tutorial.title.includes(search) ||
      tutorial.description.includes(search) ||
      tutorial.content.includes(search);
    const matchesCategory =
      selectedCategory === "همه" || tutorial.category === selectedCategory;
    const matchesLevel =
      selectedLevel === "همه" || tutorial.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
          <GraduationCap size={28} className="text-emerald-600" />
          آموزش‌های تخصصی
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          مجموعه آموزش‌های حسابداری، مالی و ذیحسابی ویژه شهرداری‌ها
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو در آموزش‌ها..."
              className="w-full pr-10 pl-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          >
            {tutorialCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          >
            <option value="همه">همه سطوح</option>
            <option value="مبتدی">مبتدی</option>
            <option value="متوسط">متوسط</option>
            <option value="پیشرفته">پیشرفته</option>
          </select>
        </div>
      </div>

      {/* Tutorials List */}
      <div className="space-y-3">
        {filteredTutorials.map((tutorial) => (
          <TutorialCard
            key={tutorial.id}
            tutorial={tutorial}
            isExpanded={expandedTutorial === tutorial.id}
            onToggle={() =>
              setExpandedTutorial(
                expandedTutorial === tutorial.id ? null : tutorial.id
              )
            }
            isPro={!!user?.isPro}
          />
        ))}
      </div>

      {filteredTutorials.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
          <GraduationCap size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">آموزشی یافت نشد</p>
        </div>
      )}
    </div>
  );
}

function TutorialCard({
  tutorial,
  isExpanded,
  onToggle,
  isPro,
}: {
  tutorial: Tutorial;
  isExpanded: boolean;
  onToggle: () => void;
  isPro: boolean;
}) {
  const isLocked = tutorial.isPro && !isPro;

  const levelColor = {
    "مبتدی": "bg-green-100 text-green-700",
    "متوسط": "bg-blue-100 text-blue-700",
    "پیشرفته": "bg-purple-100 text-purple-700",
  };

  return (
    <div
      className={`bg-white rounded-xl border shadow-sm overflow-hidden transition-all ${
        isLocked ? "border-amber-200" : "border-gray-100"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center gap-3 text-right hover:bg-gray-50 transition-colors"
      >
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
            isLocked
              ? "bg-amber-100 text-amber-600"
              : "bg-emerald-100 text-emerald-600"
          }`}
        >
          {isLocked ? <Lock size={16} /> : <Play size={16} />}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-800 truncate">
            {tutorial.title}
          </h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={`text-xs px-2 py-0.5 rounded-full ${levelColor[tutorial.level]}`}>
              {tutorial.level}
            </span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <Clock size={10} />
              {tutorial.duration}
            </span>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
              {tutorial.category}
            </span>
          </div>
        </div>
        {isLocked && (
          <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full flex items-center gap-1 flex-shrink-0">
            <Crown size={10} />
            ویژه
          </span>
        )}
        {isExpanded ? (
          <ChevronUp size={16} className="text-gray-400 flex-shrink-0" />
        ) : (
          <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
        )}
      </button>

      {isExpanded && (
        <div className="px-4 pb-4">
          {isLocked ? (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
              <Lock size={32} className="text-amber-400 mx-auto mb-3" />
              <p className="text-sm text-amber-700 mb-2">
                این آموزش فقط برای کاربران اشتراک ویژه در دسترس است
              </p>
              <p className="text-xs text-amber-600 mb-3">{tutorial.description}</p>
              <Link
                to="/subscription"
                className="inline-flex items-center gap-2 bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors"
              >
                <Crown size={14} />
                <span>خرید اشتراک ویژه</span>
              </Link>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-3">
                {tutorial.description}
              </p>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <p className="text-sm text-gray-700 leading-7">
                  {tutorial.content}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  مدت: {tutorial.duration}
                </span>
                <span>سطح: {tutorial.level}</span>
                <span>دسته: {tutorial.category}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
