"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { searchInteractions, interactions, type Interaction } from "@/lib/interactionData";

const dangerConfig = {
  "要確認": {
    bg: "bg-red-50",
    border: "border-red-300",
    badge: "bg-red-600 text-white",
    icon: "🚨",
    label: "要確認",
  },
  "注意": {
    bg: "bg-orange-50",
    border: "border-orange-300",
    badge: "bg-orange-500 text-white",
    icon: "⚠️",
    label: "注意",
  },
};

function InteractionCard({ item }: { item: Interaction }) {
  const config = dangerConfig[item.dangerLevel];

  return (
    <div className={`rounded-xl border-2 ${config.border} ${config.bg} overflow-hidden`}>
      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${config.badge}`}>
                {config.icon} {config.label}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mt-2">
              {item.food}
              <span className="text-gray-500 mx-2">×</span>
              {item.medicine}
            </h3>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-bold text-gray-600 mb-1">どんな影響があるか</p>
            <p className="text-base text-gray-900 leading-relaxed">{item.effect}</p>
          </div>

          <div className="bg-white bg-opacity-60 rounded-lg p-3">
            <p className="text-sm font-bold text-gray-600 mb-1">なぜ起こるか（仕組み）</p>
            <p className="text-base text-gray-700 leading-relaxed">{item.mechanism}</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <p className="text-sm font-bold text-gray-700 mb-1">💡 アドバイス</p>
            <p className="text-base text-gray-800 leading-relaxed">{item.advice}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const quickSearches = [
  { label: "グレープフルーツ", icon: "🍊" },
  { label: "納豆", icon: "🫘" },
  { label: "アルコール", icon: "🍺" },
  { label: "牛乳", icon: "🥛" },
  { label: "コーヒー", icon: "☕" },
  { label: "ワルファリン", icon: "💊" },
];

function InteractionsContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQ);
  const [results, setResults] = useState<Interaction[]>([]);
  const [searched, setSearched] = useState(!!initialQ);

  useEffect(() => {
    if (initialQ) {
      setResults(searchInteractions(initialQ));
      setSearched(true);
    }
  }, [initialQ]);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.trim()) {
      setResults(searchInteractions(q));
      setSearched(true);
    } else {
      setResults([]);
      setSearched(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">相互作用チェック</h1>
        <p className="text-lg text-gray-600">
          食べ物や薬の名前を入力して<br className="sm:hidden" />危険な組み合わせを確認できます
        </p>
      </div>

      {/* Search Input */}
      <div className="mb-4">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="例：グレープフルーツ、納豆、アルコール..."
            className="w-full pl-14 pr-12 py-5 text-lg rounded-2xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none bg-white shadow-sm"
          />
          {query && (
            <button
              onClick={() => handleSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xl"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Quick Search Buttons */}
      <div className="mb-6">
        <p className="text-base text-gray-500 mb-3">よく調べられるキーワード：</p>
        <div className="flex flex-wrap gap-2">
          {quickSearches.map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => handleSearch(label)}
              className={`flex items-center gap-2 px-4 py-3 rounded-full border-2 text-base font-medium transition-all ${
                query === label
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-white border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50"
              }`}
            >
              <span className="text-xl">{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {searched && (
        <div className="mb-6">
          {results.length > 0 ? (
            <>
              <p className="text-lg text-gray-600 mb-3">
                <strong>{results.length}件</strong>の相互作用が見つかりました
              </p>
              <div className="space-y-4">
                {results.map((item) => (
                  <InteractionCard key={item.id} item={item} />
                ))}
              </div>
            </>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
              <div className="text-5xl mb-3">✅</div>
              <p className="text-green-800 font-bold text-xl mb-2">該当なし</p>
              <p className="text-green-700 text-base leading-relaxed">
                「{query}」に関する主要な相互作用はデータにありませんでした。<br />
                ただし、すべての相互作用を網羅しているわけではありません。<br />
                心配な場合は薬剤師にご相談ください。
              </p>
            </div>
          )}
        </div>
      )}

      {/* All interactions list when no search */}
      {!searched && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">主な相互作用一覧</h2>
          <div className="space-y-3">
            {interactions.map((item) => {
              const config = dangerConfig[item.dangerLevel];
              return (
                <button
                  key={item.id}
                  onClick={() => handleSearch(item.food)}
                  className={`w-full text-left rounded-xl border-2 ${config.border} ${config.bg} px-4 py-3 hover:opacity-80 transition-opacity`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${config.badge} mr-2`}>
                        {config.icon} {item.dangerLevel}
                      </span>
                      <span className="font-bold text-gray-900">{item.food}</span>
                      <span className="text-gray-500 mx-1">×</span>
                      <span className="text-gray-700 text-sm">{item.medicine.split("（")[0]}</span>
                    </div>
                    <span className="text-gray-400 text-xl flex-shrink-0">›</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-8 bg-gray-100 border border-gray-200 rounded-2xl p-5">
        <p className="text-gray-700 text-sm leading-relaxed">
          <strong>📋 注意事項</strong><br />
          このリストは代表的な相互作用を掲載したものです。すべての相互作用を網羅するものではありません。
          処方薬を服用中の方は、必ず担当の医師・薬剤師にご確認ください。
        </p>
      </div>
    </div>
  );
}

export default function InteractionsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="text-center py-12 text-gray-500">読み込み中...</div>
      </div>
    }>
      <InteractionsContent />
    </Suspense>
  );
}
