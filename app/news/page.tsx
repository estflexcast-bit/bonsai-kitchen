import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お知らせ",
  description: "BONSAI KITCHEN TAKAMATSU（高松市田町）からの最新のお知らせ。営業時間の変更やメニュー・価格の改定情報をご案内します。",
  alternates: { canonical: "/news" },
};

const newsItems = [
  { date: "2026.12.06", category: "メニュー", title: "テイクアウトメニュー価格改定のお知らせ",
    body: "いつもBONSAI KITCHEN TAKAMATSUをご利用いただき、誠にありがとうございます。\n諸般の事情により、テイクアウトメニューの価格を下記のとおり改定させていただきます。\n\n【対象】テイクアウトメニュー全品\n【変更内容】各商品の値上げ\n【実施日】2026年12月1日より\n\nお客様にはご負担をおかけいたしますが、品質維持のため何卒ご理解賜りますようお願い申し上げます。\n今後とも変わらぬご愛顧を心よりお願い申し上げます。" },
  { date: "2026.08.28", category: "営業", title: "営業時間を変更いたしました",
    body: "いつもBONSAI KITCHEN TAKAMATSUをご利用いただき、誠にありがとうございます。\nこのたび、営業時間を下記のとおり変更いたしました。\n\n【営業時間】\n月曜日　10:00〜14:00\n火曜日　10:00〜14:00\n水曜日　定休日（事前注文のみ）\n木曜日　10:00〜14:00 ／ 16:00〜20:00\n金曜日　10:00〜14:00 ／ 16:00〜20:00\n土曜日　10:00〜14:00 ／ 16:00〜20:00\n日曜日　定休日（事前注文のみ）\n\n水・日曜日は定休日となりますが、事前のご注文は承っております。\n今後とも皆さまのご来店を心よりお待ちしております。" },
  { date: "2026.08.01", category: "営業", title: "８月より営業時間変更します",
    body: "いつもBONSAI KITCHEN TAKAMATSUをご利用いただき、誠にありがとうございます。\n2026年8月より営業時間を変更いたします。\nこれまでのランチ営業に加え、新たにディナータイムを開始いたします。\n\n🍱 ランチタイム\n平日・第2・第4土曜日\n10:00 〜 14:00\n\n🌙 ディナータイム\n木・金・土曜日\n16:00 〜 20:00\n\n今後も皆さまに美味しいお弁当とお食事をお届けできるよう努めてまいります。\n皆さまのご来店を心よりお待ちしております。" },
  { date: "2026.07.01", category: "お知らせ", title: "７月１日よりプレオープン！",
    body: "７月１日より待望のお弁当屋さんとしてプレオープンを開始します。予約は６月３０日より受付開始。プレオープン期間はイートイン不可となります。\n\n【営業時間】11:00〜\n【土日】事前予約のみ\n【電話番号】090-9550-6738" },
];

const categoryColor = {
  "お知らせ": "#5C5248",
  "メニュー":  "#4A5740",
  "新メニュー": "#8B1A1A",
  "営業":      "#8A7D72",
};

export default function NewsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-center mb-14">
        <p className="en-label mb-2">NEWS</p>
        <h1 className="font-bold mb-5" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "2rem", letterSpacing: "0.18em" }}>
          お知らせ
        </h1>
        <div style={{ width: "2rem", height: "1px", backgroundColor: "#8B1A1A", opacity: 0.55, margin: "0 auto" }} />
      </div>

      <ul className="space-y-4">
        {newsItems.map((item) => (
          <li key={item.title} className="paper-card p-6" style={{ borderLeft: "2px solid #8B1A1A" }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs tabular-nums" style={{ color: "#8A7D72", fontFamily: "'Noto Serif JP', serif" }}>
                {item.date}
              </span>
              <span
                className="text-[10px] px-2 py-0.5"
                style={{ border: `1px solid ${categoryColor[item.category as keyof typeof categoryColor] ?? "#8A7D72"}`, color: categoryColor[item.category as keyof typeof categoryColor] ?? "#8A7D72", fontFamily: "'Noto Serif JP', serif" }}
              >
                {item.category}
              </span>
            </div>
            <h2 className="font-bold mb-2 text-sm" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>
              {item.title}
            </h2>
            <p className="text-xs leading-loose" style={{ color: "#8A7D72", whiteSpace: "pre-line" }}>{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}