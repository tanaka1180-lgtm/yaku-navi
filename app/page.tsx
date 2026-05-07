import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="text-6xl mb-4">💊</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">薬ナビ</h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          市販薬の情報と<br />食べ物・薬の相互作用を確認できます
        </p>
      </div>

      {/* Main Features */}
      <div className="space-y-4 mb-10">
        <Link href="/symptoms" className="block">
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg hover:border-blue-200 transition-all active:scale-[0.98]">
            <div className="flex items-center gap-4">
              <div className="text-5xl">🔍</div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">症状から探す</h2>
                <p className="text-gray-600">
                  かぜ・痛み・胃腸・アレルギーの症状別に市販薬の一般情報を確認できます
                </p>
              </div>
              <span className="text-gray-400 text-2xl">›</span>
            </div>
          </div>
        </Link>

        <Link href="/interactions" className="block">
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg hover:border-orange-200 transition-all active:scale-[0.98]">
            <div className="flex items-center gap-4">
              <div className="text-5xl">⚡</div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">相互作用チェック</h2>
                <p className="text-gray-600">
                  食べ物や薬の名前を入力して、危険な組み合わせがないか確認できます
                </p>
              </div>
              <span className="text-gray-400 text-2xl">›</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Quick Tips */}
      <div className="bg-blue-50 rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-bold text-blue-900 mb-3">💡 よく調べられる相互作用</h3>
        <ul className="space-y-2 text-blue-800">
          <li className="flex items-center gap-2">
            <span>🍊</span>
            <Link href="/interactions?q=グレープフルーツ" className="underline underline-offset-2">グレープフルーツ × 高血圧薬</Link>
          </li>
          <li className="flex items-center gap-2">
            <span>🫘</span>
            <Link href="/interactions?q=納豆" className="underline underline-offset-2">納豆 × 血液をサラサラにする薬</Link>
          </li>
          <li className="flex items-center gap-2">
            <span>🍺</span>
            <Link href="/interactions?q=アルコール" className="underline underline-offset-2">アルコール × 睡眠薬・鎮痛薬</Link>
          </li>
        </ul>
      </div>

      {/* Disclaimer full */}
      <div className="bg-gray-100 rounded-2xl p-6 border border-gray-200">
        <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span>📋</span> 免責事項
        </h3>
        <div className="text-sm text-gray-700 space-y-2 leading-relaxed">
          <p>
            このアプリに掲載されている情報は、一般的な参考情報の提供のみを目的としています。
          </p>
          <p>
            <strong>医師・薬剤師による診断・処方・投薬指導の代替とはなりません。</strong>
          </p>
          <p>
            薬の使用に関しては、必ず添付文書をよく読んで正しく使用し、疑問な点は医師または薬剤師にご相談ください。
          </p>
          <p>
            症状が重い場合・改善しない場合・副作用が疑われる場合は、速やかに医療機関を受診してください。
          </p>
        </div>
      </div>
    </div>
  );
}
