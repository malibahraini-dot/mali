import React, { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Globe,
  Database,
  ExternalLink,
  Shield,
  Loader2,
  Search,
  AlertCircle,
} from "lucide-react";
import { findAnswer, ChatMessage } from "../data/faq";
import { hybridSearch, SearchResult } from "../services/webSearch";

interface BotMessage extends ChatMessage {
  sources?: SearchResult[];
  isFromWeb?: boolean;
  isLoading?: boolean;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>([
    {
      id: "0",
      text: "سلام! من دستیار هوشمند امور مالی شهرداری هستم. سؤالات خود را درباره قوانین مالی، ذیحسابی، حسابداری و عوارض بپرسید.\n\n🔍 قابلیت جستجو در وب نیز فعال است.",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [webSearchEnabled, setWebSearchEnabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: BotMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const query = input;
    setInput("");
    setIsLoading(true);

    // نمایش پیام در حال جستجو
    const loadingId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      {
        id: loadingId,
        text: webSearchEnabled
          ? "در حال جستجو در پایگاه داده و منابع رسمی..."
          : "در حال جستجو در پایگاه داده...",
        sender: "bot",
        timestamp: new Date(),
        isLoading: true,
      },
    ]);

    try {
      let result: {
        answer: string;
        sources: SearchResult[];
        isFromWeb: boolean;
      };

      if (webSearchEnabled) {
        // جستجوی ترکیبی: دیتابیس داخلی + وب
        result = await hybridSearch(query, findAnswer);
      } else {
        // فقط جستجو در دیتابیس داخلی
        const answer = findAnswer(query);
        result = {
          answer,
          sources: [],
          isFromWeb: false,
        };
      }

      // حذف پیام loading و اضافه کردن پاسخ واقعی
      setMessages((prev) => {
        const filtered = prev.filter((m) => m.id !== loadingId);
        return [
          ...filtered,
          {
            id: (Date.now() + 2).toString(),
            text: result.answer,
            sender: "bot",
            timestamp: new Date(),
            sources: result.sources,
            isFromWeb: result.isFromWeb,
          },
        ];
      });
    } catch (error) {
      setMessages((prev) => {
        const filtered = prev.filter((m) => m.id !== loadingId);
        return [
          ...filtered,
          {
            id: (Date.now() + 2).toString(),
            text: "متأسفانه خطایی در جستجو رخ داد. لطفاً دوباره تلاش کنید.",
            sender: "bot",
            timestamp: new Date(),
          },
        ];
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 left-6 bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:bg-emerald-700 transition-all hover:scale-110 z-50 relative"
        >
          <MessageCircle size={24} />
          {webSearchEnabled && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white" />
          )}
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 left-6 w-[calc(100vw-3rem)] sm:w-96 h-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-l from-emerald-600 to-emerald-700 text-white p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <span className="font-bold text-sm">دستیار مالی شهرداری</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-emerald-800 p-1 rounded"
            >
              <X size={18} />
            </button>
          </div>

          {/* Web Search Toggle */}
          <div className="bg-gray-50 border-b border-gray-200 px-4 py-2 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <Globe size={14} className="text-blue-600" />
              <span className="text-xs text-gray-600">جستجو در وب</span>
            </div>
            <button
              onClick={() => setWebSearchEnabled(!webSearchEnabled)}
              className={`relative w-10 h-5 rounded-full transition-colors ${
                webSearchEnabled ? "bg-emerald-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  webSearchEnabled ? "right-0.5" : "right-5"
                }`}
              />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-200 flex-shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="سؤال خود را بنویسید..."
                disabled={isLoading}
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:bg-gray-100"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-emerald-600 text-white p-2 rounded-full hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </div>
            {webSearchEnabled && (
              <p className="text-[10px] text-gray-400 mt-1 text-center">
                🔒 فقط از منابع رسمی و معتبر استفاده می‌شود
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function MessageBubble({ message }: { message: BotMessage }) {
  if (message.isLoading) {
    return (
      <div className="flex items-start gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-emerald-100 text-emerald-700">
          <Bot size={14} />
        </div>
        <div className="bg-gray-100 rounded-2xl rounded-tr-sm p-3 flex items-center gap-2">
          <Loader2 size={14} className="animate-spin text-emerald-600" />
          <span className="text-sm text-gray-600">{message.text}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex items-start gap-2 ${
        message.sender === "user" ? "flex-row-reverse" : ""
      }`}
    >
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
          message.sender === "bot"
            ? "bg-emerald-100 text-emerald-700"
            : "bg-blue-100 text-blue-700"
        }`}
      >
        {message.sender === "bot" ? (
          <Bot size={14} />
        ) : (
          <User size={14} />
        )}
      </div>
      <div className="max-w-[80%] space-y-2">
        <div
          className={`p-3 rounded-2xl text-sm leading-relaxed ${
            message.sender === "bot"
              ? "bg-gray-100 text-gray-800 rounded-tr-sm"
              : "bg-emerald-600 text-white rounded-tl-sm"
          }`}
        >
          {message.text.split("\n").map((line, i) => (
            <p key={i} className={i > 0 ? "mt-1" : ""}>
              {line}
            </p>
          ))}
        </div>

        {/* Sources */}
        {message.isFromWeb && message.sources && message.sources.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Shield size={12} className="text-blue-600" />
              <span className="text-xs font-medium text-blue-700">
                منابع رسمی استفاده شده:
              </span>
            </div>
            <div className="space-y-1.5">
              {message.sources.map((source, index) => (
                <a
                  key={index}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 p-2 bg-white rounded-lg border border-blue-100 hover:border-blue-300 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 truncate">
                      {source.source}
                    </p>
                    <p className="text-[10px] text-gray-500 truncate mt-0.5">
                      {source.url}
                    </p>
                  </div>
                  <ExternalLink
                    size={12}
                    className="text-blue-400 group-hover:text-blue-600 flex-shrink-0 mt-0.5"
                  />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-1 mt-2 pt-2 border-t border-blue-100">
              <AlertCircle size={10} className="text-blue-500" />
              <span className="text-[10px] text-blue-600">
                پاسخ از جستجوی وب (منابع رسمی)
              </span>
            </div>
          </div>
        )}

        {/* Local Database Badge */}
        {message.sender === "bot" &&
          !message.isFromWeb &&
          !message.isLoading &&
          message.text &&
          !message.text.includes("متأسفانه") && (
            <div className="flex items-center gap-1 px-2">
              <Database size={10} className="text-gray-400" />
              <span className="text-[10px] text-gray-400">
                از پایگاه داده داخلی
              </span>
            </div>
          )}
      </div>
    </div>
  );
}
