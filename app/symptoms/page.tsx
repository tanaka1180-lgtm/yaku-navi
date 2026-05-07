"use client";

import { useState } from "react";
import { categories, type Category, type Medicine } from "@/lib/medicineData";

function MedicineCard({ medicine }: { medicine: Medicine }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <div>
          <h3 className="text-lg font-bold text-gray-900">{medicine.name}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{medicine.usage}</p>
        </div>
        <span className={`text-gray-400 text-2xl flex-shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}>›</span>
      </button>

      {open && (
        <div className="border-t border-gray-100 px-5 py-4 space-y-5">
          {/* Ingredients */}
          <div>
            <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-2">主な成分</h4>
            <div className="flex flex-wrap gap-2">
              {medicine.ingredients.map((ing) => (
                <span key={ing} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Precautions */}
          <div>
            <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-2">注意事項</h4>
            <ul className="space-y-2">
              {medicine.precautions.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-orange-500 mt-0.5 flex-shrink-0">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Special Groups */}
          <div>
            <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-2">特別な方への注意</h4>
            <div className="space-y-2">
              <div className="bg-pink-50 border border-pink-200 rounded-lg p-3">
                <p className="text-sm font-bold text-pink-700 mb-1">🤰 妊婦の方</p>
                <p className="text-sm text-pink-800">{medicine.specialGroups.pregnant}</p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm font-bold text-yellow-700 mb-1">👦 お子さん</p>
                <p className="text-sm text-yellow-800">{medicine.specialGroups.children}</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                <p className="text-sm font-bold text-purple-700 mb-1">👴 高齢者の方</p>
                <p className="text-sm text-purple-800">{medicine.specialGroups.elderly}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CategorySection({ category }: { category: Category }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border-2 border-gray-200 overflow-hidden bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-5 flex items-center gap-4 hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <span className="text-4xl">{category.icon}</span>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">{category.name}</h2>
          <p className="text-gray-500 text-sm mt-0.5">{category.description}</p>
        </div>
        <span className={`text-gray-400 text-3xl flex-shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}>›</span>
      </button>

      {open && (
        <div className="border-t-2 border-gray-100 p-4 space-y-3 bg-gray-50">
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">症状から探す</h1>
        <p className="text-gray-600">
          カテゴリをタップすると市販薬の一般情報が表示されます
        </p>
      </div>

      <div className="space-y-4">
        {categories.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-5">
        <p className="text-blue-800 text-sm leading-relaxed">
          <strong>💊 薬の選び方について</strong><br />
          ここに記載されているのは一般的な情報です。症状や体質によって適した薬は異なります。
          薬局で薬剤師にご相談いただくか、かかりつけ医にご相談ください。
        </p>
      </div>
    </div>
  );
}
