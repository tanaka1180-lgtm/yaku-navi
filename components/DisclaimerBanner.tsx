export default function DisclaimerBanner() {
  return (
    <div className="bg-amber-50 border-b-2 border-amber-400 px-4 py-3">
      <div className="max-w-2xl mx-auto flex items-start gap-2">
        <span className="text-amber-600 text-lg flex-shrink-0 mt-0.5">⚠️</span>
        <p className="text-amber-800 text-sm leading-relaxed">
          <strong>ご注意：</strong>このアプリは一般的な情報提供のみを目的としています。医師・薬剤師による診断・処方の代わりにはなりません。
          症状が重い場合や不安な場合は、必ず医師または薬剤師にご相談ください。
        </p>
      </div>
    </div>
  );
}
