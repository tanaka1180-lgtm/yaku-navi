import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="text-7xl mb-4">💊</div>
        <h1 className="text-5xl font-bold text-gray-900 mb-3 tracking-tight">薬ナビ</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          市販薬の情報と<br />
          食べ物・薬の相互作用を確認できます
        </p>
      </div>

      {/* Main Features */}
      <div className="space-y-4 mb-10">
        <Link href="/symptoms" className="block">
          <div className="bg-white rounded-2xl shadow-md border-2 border-sky-100 p-6 hover:shadow-lg hover:border-sky-300 transition-all active:scale-[0.98]">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <span className="text-4xl">🔍</span>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">症状から探す</h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  かぜ・痛み・胃腸・アレルギー<br className="sm:hidden" />から市販薬を調べる
                </p>
              </div>
              <span className="text-gray-400 text-3xl font-light flex-shrink-0">›</span>
            </div>
          </div>
        </Link>

        <Link href="/interactions" className="block">
          <div className="bg-white rounded-2xl shadow-md border-2 border-orange-100 p-6 hover:shadow-lg hover:border-orange-300 transition-all active:scale-[0.98]">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <span className="text-4xl">⚡</span>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">相互作用チェック</h2>
                <p className="text-base text-gray-600 leading-relaxed">
                  食べ物や薬の危険な<br className="sm:hidden" />組み合わせを確認する
                </p>
              </div>
              <span className="text-gray-400 text-3xl font-light flex-shrink-0">›</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Quick Tips */}
      <div className="bg-blue-50 rounded-2xl p-6 mb-6 border border-blue-100">
        <h3 className="text-lg font-bold text-blue-900 mb-4">💡 よく調べられる相互作用</h3>
        <ul className="space-y-3 text-blue-800">
          <li>
            <Link
              href="/interactions?q=グレープフルーツ"
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <span className="text-2xl">🍊</span>
              <span className="text-base font-medium underline underline-offset-2">グレープフルーツ × 高血圧薬</span>
            </Link>
          </li>
          <li>
            <Link
              href="/interactions?q=納豆"
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <span className="text-2xl">🫘</span>
              <span className="text-base font-medium underline underline-offset-2">納豆 × 血液をサラサラにする薬</span>
            </Link>
          </li>
          <li>
            <Link
              href="/interactions?q=アルコール"
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <span className="text-2xl">🍺</span>
              <span className="text-base font-medium underline underline-offset-2">アルコール × 睡眠薬・鎮痛薬</span>
            </Link>
          </li>
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="bg-gray-100 rounded-2xl p-5 border border-gray-200">
        <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span>📋</span> 免責事項
        </h3>
        <div className="text-sm text-gray-700 space-y-2 leading-relaxed">
          <p>このアプリは一般的な参考情報の提供のみを目的としています。</p>
          <p>
            <strong>医師・薬剤師による診断・処方・投薬指導の代替とはなりません。</strong>
          </p>
          <p>薬の使用には必ず添付文書をよく読み、疑問は医師または薬剤師にご相談ください。</p>
          <p>症状が重い場合・改善しない場合は、速やかに医療機関を受診してください。</p>
        </div>
      </div>
    </div>
  );
}
