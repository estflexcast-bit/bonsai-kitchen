import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import MobileNav from "./components/MobileNav";
import "./globals.css";

const SITE_URL = "https://bonsaikitchen-takamatsu.jp";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} TAKAMATSU | ${siteConfig.tagline}（高松市田町）`,
    template: `%s | ${siteConfig.name} 高松`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  verification: {
    google: "XO67ySeVjfX484yVvMgbifgS1Fl7CDoxmnQk4UR-5Z0",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_URL,
    siteName: `${siteConfig.name} TAKAMATSU`,
    title: `${siteConfig.name} TAKAMATSU | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: "/logo.png", alt: `${siteConfig.name} TAKAMATSU` }],
  },
};

// ── 構造化データ（JSON-LD）：店舗情報＋サイト情報 ──
const dayOfWeekMap: Record<string, string> = {
  "月曜日": "Monday", "火曜日": "Tuesday", "水曜日": "Wednesday",
  "木曜日": "Thursday", "金曜日": "Friday", "土曜日": "Saturday", "日曜日": "Sunday",
};

const openingHours = siteConfig.hours.weekly
  .filter((d) => !d.closed)
  .flatMap((d) =>
    d.slots.map((slot) => {
      const [opens, closes] = slot.split("〜");
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: dayOfWeekMap[d.day],
        opens,
        closes,
      };
    })
  );

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      "@id": `${SITE_URL}/#restaurant`,
      name: `${siteConfig.name} TAKAMATSU`,
      alternateName: "盆栽キッチン",
      url: SITE_URL,
      image: `${SITE_URL}/logo.png`,
      logo: `${SITE_URL}/logo.png`,
      description: siteConfig.description,
      servesCuisine: ["日本料理", "弁当", "お惣菜"],
      priceRange: "¥450〜¥1,280",
      telephone: siteConfig.contact.phone,
      address: {
        "@type": "PostalAddress",
        postalCode: siteConfig.contact.address.zip.replace("〒", ""),
        addressCountry: "JP",
        addressRegion: "香川県",
        addressLocality: "高松市",
        streetAddress: "田町3-20",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 34.337297,
        longitude: 134.045884,
      },
      hasMap: "https://www.google.com/maps/search/?api=1&query=34.337297,134.045884",
      openingHoursSpecification: openingHours,
      acceptsReservations: true,
      takeaway: true,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: `${siteConfig.name} TAKAMATSU`,
      url: SITE_URL,
      inLanguage: "ja-JP",
      publisher: { "@id": `${SITE_URL}/#restaurant` },
    },
  ],
};

const navLinks = [
  { href: "/",       label: "ホーム"   },
  { href: "/menu",   label: "メニュー" },
  { href: "/news",   label: "お知らせ" },
  { href: "/access", label: "店舗情報" },
  { href: "/order",  label: "ご注文"   },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500&family=Noto+Serif+JP:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">

        {/* 構造化データ（JSON-LD） */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* ── ヘッダー ── */}
        <header
          className="sticky top-0 z-50"
          style={{ backgroundColor: "#FAFAF8", borderBottom: "1px solid #DDD8D0", boxShadow: "0 1px 8px rgba(26,18,8,0.07)" }}
        >
          {/* 最上部の朱線 */}
          <div style={{ height: "2px", background: "linear-gradient(90deg, transparent 5%, #8B1A1A 30%, #8B1A1A 70%, transparent 95%)" }} />

          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between h-14">

              {/* ロゴ */}
              <Link href="/" className="flex items-center gap-2 group">
                <img
                  src="/logo.png"
                  alt="BONSAI KITCHEN TAKAMATSU"
                  style={{ width: "2.6rem", height: "2.6rem", opacity: 1 }}
                />
                <div>
                  <p
                    className="font-bold tracking-[0.3em] leading-none"
                    style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "0.88rem" }}
                  >
                    BONSAI KITCHEN
                  </p>
                  <p
                    className="tracking-[0.4em] leading-none mt-0.5"
                    style={{ color: "#8A7D72", fontSize: "0.48rem" }}
                  >
                    TAKAMATSU
                  </p>
                </div>
              </Link>

              {/* デスクトップナビ */}
              <nav className="hidden md:flex items-center gap-8">
                {navLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="nav-link">{l.label}</Link>
                ))}
                <Link
                  href="/order"
                  className="text-xs font-bold tracking-widest px-4 py-1.5 transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: "#06C755",
                    color: "#fff",
                    fontFamily: "'Noto Serif JP', serif",
                  }}
                >
                  LINE注文
                </Link>
              </nav>

              <MobileNav />
            </div>
          </div>

        </header>

        <main className="flex-1">{children}</main>

        {/* ── フッター ── */}
        <footer style={{ backgroundColor: "rgba(244,240,232,0.88)", backdropFilter: "blur(2px)", borderTop: "1px solid #DDD8D0" }}>
          <div style={{ height: "2px", background: "linear-gradient(90deg, transparent 5%, #8B1A1A 30%, #8B1A1A 70%, transparent 95%)" }} />
          <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <img src="/logo.png" alt="logo" style={{ width: "2rem", height: "2rem", opacity: 0.7 }} />
                  <div>
                    <p className="font-bold tracking-[0.25em] leading-none" style={{ color: "#1A1208", fontFamily: "'Noto Serif JP', serif", fontSize: "0.82rem" }}>
                      {siteConfig.name}
                    </p>
                    <p className="tracking-[0.35em] leading-none mt-0.5" style={{ color: "#8A7D72", fontSize: "0.44rem" }}>TAKAMATSU</p>
                  </div>
                </div>
                <p className="text-xs leading-loose" style={{ color: "#8A7D72" }}>
                  毎朝丁寧に仕込む、<br />心を込めた手作り弁当。
                </p>
              </div>

              <div>
                <p className="en-label mb-3">HOURS</p>
                <p className="text-xs leading-loose" style={{ color: "#8A7D72" }}>
                  {siteConfig.hours.lunch.label}　{siteConfig.hours.lunch.time}<br />
                  <span style={{ fontSize: "0.68rem" }}>（{siteConfig.hours.lunch.days}）</span><br />
                  {siteConfig.hours.dinner.label}　{siteConfig.hours.dinner.time}<br />
                  <span style={{ fontSize: "0.68rem" }}>（{siteConfig.hours.dinner.days}）</span>
                </p>
              </div>

              <div>
                <p className="en-label mb-3">CONTACT</p>
                <p className="text-xs leading-loose" style={{ color: "#8A7D72" }}>
                  {siteConfig.contact.address.zip}<br />
                  {siteConfig.contact.address.full}<br />
                  {siteConfig.contact.phone}（店舗）<br />
                  {siteConfig.contact.phoneMobile}（携帯）
                </p>
              </div>
            </div>

            <div style={{ borderTop: "1px solid #DDD8D0", paddingTop: "1.5rem" }}>
              <p className="text-center" style={{ color: "#8A7D72", fontSize: "0.62rem", letterSpacing: "0.3em" }}>
                © {new Date().getFullYear()} {siteConfig.name}
              </p>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
