import React, { useState } from "react";
import { Search, BookOpen, Lock, ChevronDown, ChevronUp, Crown } from "lucide-react";
import { rules, ruleCategories, Rule } from "../data/rules";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Rules() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [expandedRule, setExpandedRule] = useState<string | null>(null);
  const { user } = useAuth();

  const filteredRules = rules.filter((rule) => {
    const matchesSearch =
      rule.title.includes(search) ||
      rule.content.includes(search) ||
      rule.articleNumber.includes(search);
    const matchesCategory =
      selectedCategory === "همه" || rule.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
          <BookOpen size={28} className="text-emerald-600" />
          قوانین و مقررات مالی شهرداری
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          مجموعه قوانین و مقررات مربوط به امور مالی و ذیحسابی شهرداری‌ها
        </p>
      </div>

      {/* Search & Filter */}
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
              placeholder="جستجو در قوانین..."
              className="w-full pr-10 pl-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          >
            {ruleCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Rules List */}
      <div className="space-y-3">
        {filteredRules.map((rule) => (
          <RuleCard
            key={rule.id}
            rule={rule}
            isExpanded={expandedRule === rule.id}
            onToggle={() =>
              setExpandedRule(expandedRule === rule.id ? null : rule.id)
            }
            isPro={!!user?.isPro}
          />
        ))}
      </div>

      {filteredRules.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
          <BookOpen size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">نتیجه‌ای یافت نشد</p>
        </div>
      )}
    </div>
  );
}

function RuleCard({
  rule,
  isExpanded,
  onToggle,
  isPro,
}: {
  rule: Rule;
  isExpanded: boolean;
  onToggle: () => void;
  isPro: boolean;
}) {
  const isLocked = rule.isPro && !isPro;

  return (
    <div
      className={`bg-white rounded-xl border shadow-sm overflow-hidden transition-all ${
        isLocked ? "border-amber-200 bg-amber-50/30" : "border-gray-100"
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
          {isLocked ? <Lock size={16} /> : <BookOpen size={16} />}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-800 truncate">
            {rule.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-gray-500">{rule.source}</span>
            <span className="text-xs text-gray-300">•</span>
            <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {rule.category}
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
              <p className="text-sm text-amber-700 mb-3">
                این محتوا فقط برای کاربران اشتراک ویژه در دسترس است
              </p>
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
              <p className="text-sm text-gray-700 leading-7">{rule.content}</p>
              <div className="mt-3 pt-3 border-t border-gray-200 flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  منبع: {rule.source}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
