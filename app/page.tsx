import Link from "next/link";

type Featured = {
  name: string;
  price: string;
  from?: boolean;
  img?: string;      // /menu/<slug>.jpg（無い場合はプレースホルダ）
  mystery?: boolean; // 画像の上に「？」（日替わり弁当）
  desc: string;
  tag: string;
};

const featuredMenu: Featured[] = [
  { name: "チキン南蛮弁当", price: "720", img: "chicken-nanban", desc: "ふんわりチキン南蛮に、自家製タルタルソースをたっぷりと。一番人気の看板メニュー。", tag: "人気No.1" },
  { name: "盆栽弁当",     price: "980", from: true, img: "bonsai-bento", desc: "BONSAI KITCHENの心を込めた特製弁当。厳選おかずを彩りよく詰め合わせた逸品。", tag: "看板" },
  { name: "初恋弁当",     price: "820", img: "hatsukoi-bento", desc: "素材を活かした、心ときめく看板弁当。ちょっと特別な日にも。", tag: "看板" },
  { name: "日替わり弁当", price: "720", img: "higawari-bento", mystery: true, desc: "その日いちばんの食材で仕立てる特製弁当。何が届くかはお楽しみ。", tag: "おすすめ" },
];

const latestNews = [
  { date: "2026.12.06", title: "テイクアウトメニュー価格改定のお知らせ" },
  { date: "2026.08.28", title: "営業時間を変更いたしました" },
  { date: "2026.08.01", title: "８月より営業時間変更します" },
  { date: "2026.07.01", title: "７月１日よりプレオープン！" },
];

const features = [
  { icon: "🌾", title: "厳選素材",   desc: "地元農家から直接仕入れた新鮮野菜と国産食材のみ。土地の恵みを大切に。"       },
  { icon: "🍳", title: "毎朝手作り", desc: "添加物不使用。毎朝4時から仕込み、一つひとつ丁寧に。盆栽を丹精するように。" },
  { icon: "🎋", title: "季節の彩り", desc: "四季折々の食材を活かした盛り付け。目でも楽しめる和の美学。"                 },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        style={{ borderBottom: "1px solid #DDD8D0" }}
      >
        {/* 左朱線 */}
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: "linear-gradient(to bottom, transparent, #8B1A1A 20%, #8B1A1A 80%, transparent)" }} />

        {/* 背景ロゴ（文字の下に重なる透かし） */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            style={{
              width: "min(38rem, 95vw)",
              height: "min(38rem, 95vw)",
              opacity: 0.13,
            }}
          />
        </div>

        {/* テキストコンテンツ */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-16 py-16 md:py-32 w-full">
          <div className="max-w-[30rem]">

            <div className="mb-7">
              <span className="hanko">手作り・無添加</span>
            </div>

            <h1
              className="font-bold leading-relaxed mb-8"
              style={{
                fontFamily: "'Noto Serif JP', serif",
                color: "#1A1208",
                fontSize: "clamp(1.9rem, 4.5vw, 3rem)",
                letterSpacing: "0.08em",
                textShadow: "0 0 24px rgba(250,250,248,1), 0 0 48px rgba(250,250,248,0.8)",
              }}
            >
              盆栽の如く、<br />
              丹念に仕立てた<br />
              <span style={{ color: "#8B1A1A" }}>一つのお弁当。</span>
            </h1>

            <div style={{ width: "2.5rem", height: "1px", backgroundColor: "#8B1A1A", opacity: 0.55, marginBottom: "1.5rem" }} />

            <p
              className="text-sm leading-loose mb-10"
              style={{
                color: "#5C5248",
                fontFamily: "'Noto Serif JP', serif",
                letterSpacing: "0.08em",
                textShadow: "0 0 16px rgba(250,250,248,1)",
              }}
            >
              素材を吟味し、毎朝丁寧に仕込む。<br />
              忙しい日常に、ほっとする和の味を。
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/menu"
                className="text-xs font-bold px-7 py-3 tracking-widest transition-opacity hover:opacity-70 text-center"
                style={{ backgroundColor: "#1A1208", color: "#F4F0E8", fontFamily: "'Noto Serif JP', serif" }}
              >
                お品書きを見る
              </Link>
              <Link
                href="/order"
                className="text-xs px-7 py-3 tracking-widest transition-opacity hover:opacity-70 text-center"
                style={{ border: "1px solid #8A7D72", color: "#5C5248", fontFamily: "'Noto Serif JP', serif" }}
              >
                ご注文はこちら
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── おすすめの品 ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="wa-divider mb-12">
          <div>
            <p className="en-label mb-1">PICKUP MENU</p>
            <h2 style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "1.35rem", fontWeight: 700 }}>
              おすすめの品
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredMenu.map((item) => (
            <div key={item.name} className="paper-card overflow-hidden hover:shadow-sm transition-shadow">
              <div
                className="h-40 relative overflow-hidden"
                style={{ backgroundColor: item.img ? "#fff" : "#F4F0E8", borderBottom: "1px solid #DDD8D0" }}
              >
                {item.img ? (
                  <img
                    src={`/menu/${item.img}.jpg`}
                    alt={item.name}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", display: "block" }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center relative">
                    <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: "radial-gradient(#8A7D72 0.8px, transparent 0.8px)", backgroundSize: "14px 14px" }} />
                    <span style={{ fontSize: "3rem", opacity: 0.55, position: "relative" }}>🍱</span>
                  </div>
                )}
                {item.mystery && (
                  <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(26,18,8,0.55)" }}>
                    <span style={{ color: "#F4F0E8", fontSize: "3rem", fontWeight: 700, fontFamily: "'Noto Serif JP', serif", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>？</span>
                  </div>
                )}
                <span className="hanko absolute top-3 left-3" style={{ fontSize: "0.55rem", padding: "0.1em 0.4em", zIndex: 2 }}>{item.tag}</span>
              </div>
              <div className="p-5">
                <div className="seal-rule mb-3" />
                <h3 className="font-bold mb-2 text-sm" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>{item.name}</h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "#8A7D72" }}>{item.desc}</p>
                <p style={{ fontFamily: "'Noto Serif JP', serif" }}>
                  <span className="font-bold" style={{ color: "#1A1208" }}>¥{item.price}</span>
                  {item.from && <span style={{ color: "#8A7D72" }}>〜</span>}
                  <span className="text-xs ml-1" style={{ color: "#8A7D72" }}>（税込）</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/menu"
            className="inline-block text-xs px-8 py-3 tracking-widest transition-opacity hover:opacity-60"
            style={{ border: "1px solid #8B1A1A", color: "#8B1A1A", fontFamily: "'Noto Serif JP', serif" }}
          >
            全品目を見る →
          </Link>
        </div>
      </section>

      {/* ── こだわり ── */}
      <section
        className="py-16 px-6"
        style={{ backgroundColor: "rgba(244,240,232,0.5)", borderTop: "1px solid #DDD8D0", borderBottom: "1px solid #DDD8D0" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="en-label mb-2">PHILOSOPHY</p>
            <h2 className="font-bold" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "1.35rem" }}>
              BONSAI KITCHENのこだわり
            </h2>
            <div style={{ width: "2rem", height: "1px", backgroundColor: "#8B1A1A", opacity: 0.5, margin: "1rem auto 0" }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="paper-card p-7 text-center">
                <div style={{ fontSize: "2rem", marginBottom: "0.8rem", opacity: 0.65 }}>{f.icon}</div>
                <div className="seal-rule mb-4" style={{ width: "2rem", margin: "0 auto 1rem" }} />
                <h3 className="font-bold mb-3 text-sm" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>{f.title}</h3>
                <p className="text-xs leading-loose" style={{ color: "#8A7D72" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── お知らせ ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="en-label mb-1">NEWS</p>
            <h2 className="font-bold" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "1.2rem" }}>
              お知らせ
            </h2>
          </div>
          <Link href="/news" className="text-xs tracking-widest hover:opacity-60 transition-opacity" style={{ color: "#8B1A1A", fontFamily: "'Noto Serif JP', serif" }}>
            一覧 →
          </Link>
        </div>
        <ul style={{ borderTop: "1px solid #DDD8D0" }}>
          {latestNews.map((n) => (
            <li key={n.title} style={{ borderBottom: "1px solid #ECEAE5" }}>
              <Link href="/news" className="flex items-center gap-6 py-4 px-2 group">
                <span className="shrink-0 text-xs tabular-nums" style={{ color: "#8A7D72", fontFamily: "'Noto Serif JP', serif", minWidth: "6rem" }}>
                  {n.date}
                </span>
                <span className="text-sm group-hover:opacity-60 transition-opacity" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>
                  {n.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── LINE CTA ── */}
      <section
        className="py-20 px-6 text-center relative"
        style={{ backgroundColor: "#F4F0E8", borderTop: "1px solid #DDD8D0", borderBottom: "1px solid #DDD8D0" }}
      >
        <div className="relative max-w-lg mx-auto">
          <p className="en-label mb-3">ORDER</p>
          <h2 className="font-bold mb-5" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "1.4rem", letterSpacing: "0.12em" }}>
            ご注文・お問い合わせ
          </h2>
          <div style={{ width: "2rem", height: "1px", backgroundColor: "#8B1A1A", opacity: 0.5, margin: "0 auto 1.5rem" }} />
          <p className="text-xs leading-loose mb-8" style={{ color: "#8A7D72", fontFamily: "'Noto Serif JP', serif" }}>
            前日12時までのご注文で翌日のお弁当をご用意します。<br />
            公式LINEからお気軽にどうぞ。
          </p>
          <Link
            href="/order"
            className="inline-flex items-center gap-2 text-xs font-bold px-8 py-3 tracking-widest transition-opacity hover:opacity-80"
            style={{ backgroundColor: "#06C755", color: "#fff", fontFamily: "'Noto Serif JP', serif" }}
          >
            LINEで注文する
          </Link>
        </div>
      </section>
    </>
  );
}
