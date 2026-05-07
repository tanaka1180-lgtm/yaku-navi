export type DangerLevel = "注意" | "要確認";

export type Interaction = {
  id: string;
  food: string;
  medicine: string;
  effect: string;
  mechanism: string;
  dangerLevel: DangerLevel;
  advice: string;
  keywords: string[];
};

export const interactions: Interaction[] = [
  {
    id: "grapefruit-calcium",
    food: "グレープフルーツ",
    medicine: "カルシウム拮抗薬（高血圧薬）",
    effect: "薬の血中濃度が大幅に上昇し、過剰な降圧・めまい・動悸が起こる恐れがあります",
    mechanism: "グレープフルーツの成分（フラノクマリン類）が薬の代謝酵素（CYP3A4）を阻害します",
    dangerLevel: "要確認",
    advice: "グレープフルーツ（ジュース含む）を摂取後24〜72時間は影響が続きます。医師・薬剤師に確認してください",
    keywords: ["グレープフルーツ", "grapefruit", "カルシウム拮抗薬", "高血圧", "血圧"],
  },
  {
    id: "grapefruit-statin",
    food: "グレープフルーツ",
    medicine: "スタチン系薬（コレステロール薬）",
    effect: "薬の血中濃度が上昇し、筋肉痛・横紋筋融解症のリスクが高まります",
    mechanism: "グレープフルーツが薬の代謝を阻害することで血中濃度が異常に上昇します",
    dangerLevel: "要確認",
    advice: "スタチン系薬を服用中の方はグレープフルーツを控えてください。影響の少ないスタチンもあるので医師に相談を",
    keywords: ["グレープフルーツ", "grapefruit", "スタチン", "コレステロール", "脂質"],
  },
  {
    id: "natto-warfarin",
    food: "納豆",
    medicine: "ワルファリン（血液をサラサラにする薬）",
    effect: "ワルファリンの効果が著しく低下し、血栓・脳梗塞のリスクが高まります",
    mechanism: "納豆のビタミンK₂がワルファリンの作用（ビタミンK拮抗）を阻害します",
    dangerLevel: "要確認",
    advice: "ワルファリン服用中は納豆を食べないでください。クロレラ・青汁・ほうれん草の大量摂取も注意が必要です",
    keywords: ["納豆", "ワルファリン", "血液サラサラ", "抗凝固", "ビタミンK"],
  },
  {
    id: "alcohol-sleeping",
    food: "アルコール",
    medicine: "睡眠薬・抗不安薬（ベンゾジアゼピン系）",
    effect: "中枢抑制が増強し、過度の眠気・呼吸抑制・意識障害が起こる危険があります",
    mechanism: "アルコールと睡眠薬はどちらも中枢神経を抑制するため、作用が重なり合います",
    dangerLevel: "要確認",
    advice: "睡眠薬・抗不安薬の服用中は絶対にお酒を飲まないでください",
    keywords: ["アルコール", "お酒", "飲酒", "睡眠薬", "抗不安薬", "ベンゾジアゼピン"],
  },
  {
    id: "alcohol-painkillers",
    food: "アルコール",
    medicine: "解熱鎮痛薬（アセトアミノフェン・NSAIDs）",
    effect: "アセトアミノフェンは肝臓への毒性が増大します。NSAIDsは胃腸障害リスクが高まります",
    mechanism: "アルコールはアセトアミノフェンの毒性代謝産物の生成を増加させ、NSAIDsと組み合わせると胃への刺激が重なります",
    dangerLevel: "注意",
    advice: "解熱鎮痛薬の服用中は飲酒を避けてください。特に毎日飲酒する方はアセトアミノフェンの使用前に薬剤師に相談を",
    keywords: ["アルコール", "お酒", "飲酒", "アセトアミノフェン", "イブプロフェン", "ロキソプロフェン", "鎮痛"],
  },
  {
    id: "alcohol-antihistamine",
    food: "アルコール",
    medicine: "抗ヒスタミン薬",
    effect: "眠気・倦怠感・集中力低下が増強されます",
    mechanism: "アルコールと抗ヒスタミン薬はともに中枢神経を抑制します",
    dangerLevel: "注意",
    advice: "抗ヒスタミン薬（花粉症薬・かぜ薬）服用中の飲酒は避けてください。車の運転は特に危険です",
    keywords: ["アルコール", "お酒", "飲酒", "抗ヒスタミン", "花粉症", "アレルギー"],
  },
  {
    id: "milk-tetracycline",
    food: "牛乳・乳製品",
    medicine: "テトラサイクリン系・キノロン系抗生物質",
    effect: "薬の吸収が大幅に低下し、抗菌効果が得られなくなる恐れがあります",
    mechanism: "牛乳のカルシウムが薬と結合し、消化管からの吸収を妨げます",
    dangerLevel: "注意",
    advice: "これらの抗生物質は牛乳・乳製品・制酸薬と一緒に服用しないでください。前後2時間は避けることが推奨されます",
    keywords: ["牛乳", "乳製品", "テトラサイクリン", "キノロン", "抗生物質", "抗菌薬"],
  },
  {
    id: "caffeine-painkillers",
    food: "コーヒー・緑茶（カフェイン）",
    medicine: "カフェイン含有鎮痛薬",
    effect: "カフェインの過剰摂取で動悸・不眠・頭痛が起こることがあります",
    mechanism: "鎮痛薬にすでにカフェインが含まれている場合、飲み物のカフェインと合わさって過剰になります",
    dangerLevel: "注意",
    advice: "カフェイン含有の鎮痛薬（複合感冒薬など）服用時は、コーヒー・紅茶・エナジードリンクの多量摂取を控えてください",
    keywords: ["コーヒー", "緑茶", "紅茶", "カフェイン", "エナジードリンク", "鎮痛薬", "頭痛薬"],
  },
  {
    id: "spinach-warfarin",
    food: "青汁・クロレラ・ほうれん草",
    medicine: "ワルファリン（血液をサラサラにする薬）",
    effect: "ワルファリンの効果が低下し、血栓リスクが高まります",
    mechanism: "ビタミンKを大量に含む食品がワルファリンの作用を阻害します",
    dangerLevel: "要確認",
    advice: "ワルファリン服用中は青汁・クロレラ・大量のほうれん草・小松菜・ブロッコリーを控えてください",
    keywords: ["青汁", "クロレラ", "ほうれん草", "小松菜", "ブロッコリー", "ワルファリン", "抗凝固", "ビタミンK"],
  },
  {
    id: "st-john-wort",
    food: "セントジョーンズワート（ハーブサプリ）",
    medicine: "多くの薬（抗HIV薬・免疫抑制薬・経口避妊薬など）",
    effect: "多くの薬の血中濃度が低下し、効果が失われる可能性があります",
    mechanism: "セントジョーンズワートが薬の代謝酵素（CYP3A4）や排出ポンプを誘導します",
    dangerLevel: "要確認",
    advice: "何らかの薬を服用中にセントジョーンズワートのサプリを摂る場合は、必ず医師・薬剤師に相談してください",
    keywords: ["セントジョーンズワート", "ハーブ", "サプリ", "西洋オトギリソウ"],
  },
  {
    id: "salt-diuretics",
    food: "塩分の多い食事",
    medicine: "利尿薬・高血圧薬",
    effect: "薬の降圧効果が低下し、高血圧のコントロールが難しくなります",
    mechanism: "過剰な塩分摂取が血圧を上昇させ、降圧薬の効果を相殺します",
    dangerLevel: "注意",
    advice: "高血圧薬・利尿薬を服用中は減塩食を心がけてください（1日6g未満が目標）",
    keywords: ["塩分", "食塩", "高血圧", "降圧薬", "利尿薬"],
  },
  {
    id: "tyramine-maoi",
    food: "チーズ・ワイン・発酵食品（チラミン含有）",
    medicine: "MAO阻害薬（一部の抗うつ薬）",
    effect: "血圧が急激に上昇し（高血圧クリーゼ）、危険な状態になることがあります",
    mechanism: "MAO阻害薬がチラミンの分解を阻害し、血圧上昇物質が蓄積します",
    dangerLevel: "要確認",
    advice: "MAO阻害薬を処方されている場合は、チーズ・ワイン・熟成食品について必ず医師・薬剤師に確認してください",
    keywords: ["チーズ", "ワイン", "発酵食品", "MAO阻害薬", "抗うつ薬", "チラミン"],
  },
];

export function searchInteractions(query: string): Interaction[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase().trim();
  return interactions.filter((item) =>
    item.keywords.some((kw) => kw.toLowerCase().includes(q)) ||
    item.food.toLowerCase().includes(q) ||
    item.medicine.toLowerCase().includes(q)
  );
}
