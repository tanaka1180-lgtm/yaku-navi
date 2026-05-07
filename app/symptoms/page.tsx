"use client";

import { useState } from "react";
import { categories, type Category, type Medicine } from "@/lib/medicineData";

function InfoRow({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="text-xl flex-shrink-0 w-7 text-center">{icon}</span>
      <div className="flex-1 min-w-0">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-0.5">{label}</span>
        <div className="text-gray-900">{children}</div>
      </div>
    </div>
  );
}

function MedicineCard({ medicine }: { medicine: Medicine }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      {/* Header — always visible */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-gray-900 leading-snug">{medicine.name}</h3>
          <p className="text-base text-gray-500 mt-1">{medicine.usage}</p>
          {/* Quick-glance tags */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-medium">
              ⏱ {medicine.timeToEffect.split("程度")[0]}程度
            </span>
            <span className="bg-green-100 text-green-800 text-xs px-2.5 py-0.5 rounded-full font-medium">
              💴 {medicine.priceRange.split("（")[0]}
            </span>
          </div>
        </div>
        <span className={`text-gray-400 text-2xl flex-shrink-0 transition-transform duration-200 mt-1 ${open ? "rotate-90" : ""}`}>›</span>
      </button>

      {open && (
        <div className="border-t border-gray-100 divide-y divide-gray-100">

          {/* ── Section 1: 商品・購入情報 */}
          <div className="px-5 py-4 space-y-4">
            <h4 className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-blue-500 rounded-full inline-block"></span>
              購入・価格情報
            </h4>

            <InfoRow icon="🏷️" label="代表的な商品名（例）">
              <div className="flex flex-wrap gap-1.5 mt-1">
                {medicine.productExamples.map((p) => (
                  <span key={p} className="bg-blue-50 border border-blue-200 text-blue-900 text-sm px-2.5 py-1 rounded-lg font-medium">
                    {p}
                  </span>
                ))}
              </div>
            </InfoRow>

            <InfoRow icon="💴" label="価格の目安">
              <p className="text-base font-medium">{medicine.priceRange}</p>
            </InfoRow>

            <InfoRow icon="🏪" label="どこで買えるか">
              <div className="flex flex-wrap gap-1.5 mt-1">
                {medicine.whereToBy.map((w) => (
                  <span key={w} className="bg-gray-100 text-gray-700 text-sm px-2.5 py-1 rounded-lg">
                    {w}
                  </span>
                ))}
              </div>
            </InfoRow>
          </div>

          {/* ── Section 2: 効果・使用期間 */}
          <div className="px-5 py-4 space-y-4">
            <h4 className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-green-500 rounded-full inline-block"></span>
              効き方・使い方の目安
            </h4>

            <InfoRow icon="⏱" label="効くまでの時間">
              <p className="text-base">{medicine.timeToEffect}</p>
            </InfoRow>

            <InfoRow icon="📅" label="何日分使えるか">
              <p className="text-base">{medicine.durationOfUse}</p>
            </InfoRow>
          </div>

          {/* ── Section 3: 成分 */}
          <div className="px-5 py-4 space-y-3">
            <h4 className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-purple-500 rounded-full inline-block"></span>
              主な成分
            </h4>
            <div className="flex flex-wrap gap-2">
              {medicine.ingredients.map((ing) => (
                <span key={ing} className="bg-purple-50 border border-purple-200 text-purple-900 text-sm px-3 py-1 rounded-full font-medium">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* ── Section 4: 注意事項 */}
          <div className="px-5 py-4 space-y-3">
            <h4 className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-orange-500 rounded-full inline-block"></span>
              注意事項
            </h4>
            <ul className="space-y-2">
              {medicine.precautions.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-orange-500 flex-shrink-0 mt-0.5">⚠</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Section 5: 特別な方への注意 */}
          <div className="px-5 py-4 space-y-3">
            <h4 className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-pink-500 rounded-full inline-block"></span>
              特別な方への注意
            </h4>
            <div className="space-y-2">
              <div className="bg-pink-50 border border-pink-200 rounded-xl p-3">
                <p className="text-sm font-bold text-pink-700 mb-1">🤰 妊婦の方</p>
                <p className="text-sm text-pink-900">{medicine.specialGroups.pregnant}</p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                <p className="text-sm font-bold text-yellow-700 mb-1">👦 お子さん</p>
                <p className="text-sm text-yellow-900">{medicine.specialGroups.children}</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-3">
                <p className="text-sm font-bold text-purple-700 mb-1">👴 高齢者の方</p>
                <p className="text-sm text-purple-900">{medicine.specialGroups.elderly}</p>
              </div>
            </div>
          </div>

          {/* ── Section 6: 病院に行く目安 */}
          <div className="px-5 py-4 space-y-3">
            <h4 className="text-sm font-bold text-red-700 flex items-center gap-1.5">
              <span className="w-1 h-4 bg-red-500 rounded-full inline-block"></span>
              🏥 こんな場合は病院へ
            </h4>
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 space-y-2">
              {medicine.whenToSeeDoctor.map((w, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-red-800">
                  <span className="text-red-500 flex-shrink-0 mt-0.5 font-bold">→</span>
                  <span>{w}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

function CategorySection({ category }: { category: Category }) {
  const [open, setOpen] = useState(false);

  const colorMap: Record<string, string> = {
    cold: "bg-sky-500",
    pain: "bg-indigo-500",
    gastro: "bg-emerald-500",
    allergy: "bg-rose-500",
  };
  const bgMap: Record<string, string> = {
    cold: "bg-sky-50 border-sky-200",
    pain: "bg-indigo-50 border-indigo-200",
    gastro: "bg-emerald-50 border-emerald-200",
    allergy: "bg-rose-50 border-rose-200",
  };

  return (
    <div className={`rounded-2xl border-2 overflow-hidden ${bgMap[category.id] ?? "bg-gray-50 border-gray-200"}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-5 flex items-center gap-4 hover:brightness-95 transition-all"
        aria-expanded={open}
      >
        <div className={`w-16 h-16 rounded-2xl ${colorMap[category.id] ?? "bg-gray-400"} flex items-center justify-center flex-shrink-0 shadow-sm`}>
          <span className="text-4xl">{category.icon}</span>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">{category.name}</h2>
          <p className="text-gray-600 text-base mt-0.5">{category.description}</p>
          <p className="text-gray-500 text-sm mt-1">{category.medicines.length}種類の薬情報</p>
        </div>
        <span className={`text-gray-500 text-3xl flex-shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}>›</span>
      </button>

      {open && (
        <div className="border-t-2 border-white border-opacity-60 p-4 space-y-3 bg-white bg-opacity-50">
          {category.medicines.map((med) => (
            <MedicineCard key={med.name} medicine={med} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SymptomsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">症状から探す</h1>
        <p className="text-lg text-gray-600">
          カテゴリをタップすると薬の詳細情報が表示されます
        </p>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-5">
        <p className="text-sm font-bold text-gray-500 mb-2">各薬に含まれる情報</p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-600">
          <span>🏷️ 代表的な商品名</span>
          <span>💴 価格の目安</span>
          <span>🏪 どこで買えるか</span>
          <span>⏱ 効くまでの時間</span>
          <span>📅 何日分使えるか</span>
          <span>🏥 病院に行く目安</span>
          <span>⚠ 注意事項</span>
          <span>👶 妊婦・子ども・高齢者</span>
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-5">
        <p className="text-blue-800 text-base leading-relaxed">
          <strong>💊 商品名について</strong><br />
          記載されている商品名はあくまで代表的な例です。同じ成分でも複数のメーカーから販売されています。
          薬局で薬剤師に「〇〇の成分が入った薬をください」と相談するのが最も確実です。
        </p>
      </div>
    </div>
  );
}
