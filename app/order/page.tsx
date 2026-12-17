import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "ご注文",
  description: "前日12時までのご注文で翌日のお弁当をご用意します。BONSAI KITCHEN TAKAMATSU（高松市田町）のお弁当は公式LINEから簡単にご注文いただけます。",
  alternates: { canonical: "/order" },
};

const LineIcon = ({ className, color }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill={color ?? "currentColor"} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.12 2 11.2c0 4.56 3.68 8.38 8.68 9.08.34.07.8.22.92.5.1.26.07.66.03.92l-.15.89c-.05.26-.22 1.03.9.56 1.12-.47 6.05-3.56 8.25-6.1C22.1 15.38 22 13.33 22 11.2 22 6.12 17.52 2 12 2z"/>
  </svg>
);

export default function OrderPage() {
  const lineReady = siteConfig.lineUrl !== null;

  return (
    <div className="max-w-xl mx-auto px-6 py-16">

      {/* ページヘッダー */}
      <div className="text-center mb-12">
        <p className="en-label mb-2">ORDER</p>
        <h1
          className="font-bold mb-5"
          style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "2rem", letterSpacing: "0.18em" }}
        >
          ご注文
        </h1>
        <div style={{ width: "2rem", height: "1px", backgroundColor: "#8B1A1A", opacity: 0.55, margin: "0 auto 1rem" }} />
        <p className="text-xs leading-loose" style={{ color: "#8A7D72", fontFamily: "'Noto Serif JP', serif" }}>
          {siteConfig.orderNote}
        </p>
      </div>

      {/* LINE カード */}
      <div className="paper-card overflow-hidden mb-6">
        {/* 上帯 */}
        <div className="px-8 py-10 text-center" style={{ backgroundColor: "#06C755", borderBottom: "2px solid #05a849" }}>
          <div
            className="inline-flex items-center justify-center w-16 h-16 mb-4"
            style={{ backgroundColor: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)" }}
          >
            <LineIcon className="w-9 h-9" color="#fff" />
          </div>
          <h2
            className="font-bold tracking-widest mb-1"
            style={{ fontFamily: "'Noto Serif JP', serif", color: "#fff", fontSize: "1.1rem" }}
          >
            公式LINE
          </h2>
          <p className="text-xs tracking-widest" style={{ color: "rgba(255,255,255,0.7)" }}>
            {siteConfig.name}
          </p>
        </div>

        {/* 本文 */}
        <div className="px-8 py-8 text-center">
          <p
            className="text-xs leading-loose mb-8"
            style={{ color: "#8A7D72", fontFamily: "'Noto Serif JP', serif" }}
          >
            ご注文・お問い合わせは公式LINEで承っています。<br />
            トーク画面からお気軽にメッセージをどうぞ。
          </p>

          {lineReady ? (
            <a
              href={siteConfig.lineUrl!}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs font-bold px-10 py-3 w-full max-w-xs tracking-widest transition-opacity hover:opacity-80"
              style={{ backgroundColor: "#06C755", color: "#fff", fontFamily: "'Noto Serif JP', serif" }}
            >
              <LineIcon className="w-4 h-4" color="#fff" />
              LINEで注文する
            </a>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <span
                className="inline-flex items-center justify-center gap-2 text-xs font-bold px-10 py-3 w-full max-w-xs tracking-widest opacity-30 cursor-not-allowed"
                style={{ backgroundColor: "#06C755", color: "#fff", fontFamily: "'Noto Serif JP', serif" }}
              >
                <LineIcon className="w-4 h-4" color="#fff" />
                LINEで注文する
              </span>
              <span className="hanko" style={{ fontSize: "0.6rem" }}>近日公開予定</span>
            </div>
          )}
        </div>
      </div>

      {/* 注文の流れ */}
      <div className="paper-card p-6 mb-5" style={{ backgroundColor: "rgba(244,240,232,0.6)" }}>
        <div className="wa-divider mb-5">
          <h3 className="text-sm font-bold" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>
            ご注文の流れ
          </h3>
        </div>
        <ol className="space-y-4">
          {[
            "「LINEで注文する」ボタンをタップ",
            "公式LINEを友だち追加（初回のみ）",
            "ご希望のメニュー・数量・受取日時をメッセージで送信",
            "確認のご返信をお送りします。当日お受け取りください。",
          ].map((text, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span
                className="shrink-0 w-5 h-5 flex items-center justify-center text-[10px] font-bold"
                style={{ backgroundColor: "#8B1A1A", color: "#F4F0E8", fontFamily: "'Noto Serif JP', serif" }}
              >
                {i + 1}
              </span>
              <span
                className="text-xs leading-loose pt-0.5"
                style={{ color: "#5C5248", fontFamily: "'Noto Serif JP', serif" }}
              >
                {text}
              </span>
            </li>
          ))}
        </ol>
        <div style={{ borderTop: "1px solid #DDD8D0", marginTop: "1.25rem", paddingTop: "1rem" }}>
          <p className="text-xs leading-loose" style={{ color: "#8A7D72" }}>
            ・ 前日12時までのご注文をお願いします。<br />
            ・ 定期でご注文もご相談ください。
          </p>
        </div>
      </div>

      {/* 電話 */}
      <div className="paper-card p-5 text-center">
        <p className="en-label mb-3">PHONE ORDER</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-2">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="font-bold transition-opacity hover:opacity-60"
            style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "1.25rem" }}
          >
            {siteConfig.contact.phone}
            <span className="text-xs font-normal ml-1" style={{ color: "#8A7D72" }}>（店舗）</span>
          </a>
          <a
            href={`tel:${siteConfig.contact.phoneMobile}`}
            className="font-bold transition-opacity hover:opacity-60"
            style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "1.25rem" }}
          >
            {siteConfig.contact.phoneMobile}
            <span className="text-xs font-normal ml-1" style={{ color: "#8A7D72" }}>（携帯）</span>
          </a>
        </div>
        <p className="text-xs mt-3 leading-relaxed" style={{ color: "#8A7D72" }}>
          {siteConfig.hours.lunch.label} {siteConfig.hours.lunch.time}　／　{siteConfig.hours.dinner.label} {siteConfig.hours.dinner.time}
        </p>
      </div>
    </div>
  );
}
