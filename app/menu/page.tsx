import type { Metadata } from "next";
import MenuThumb from "./MenuThumb";

export const metadata: Metadata = {
  title: "メニュー",
  description: "唐揚げ弁当・チキン南蛮弁当・のり弁当・盆栽弁当など、高松市田町の手作り弁当のお品書き。ランチ／ディナーの価格、テイクアウト、追加注文もご案内します。",
  alternates: { canonical: "/menu" },
};

type MenuItem = {
  name: string;
  price: string;
  from?: boolean;    // 「〜」表記（〇〇円から）
  note?: string;
  img?: string;      // /menu/<slug>.jpg のスラッグ（無い場合はプレースホルダ）
  mystery?: boolean; // 画像の上に「？」を重ねる（日替わり弁当）
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

type TimeBlock = {
  icon: string;
  period: string;
  time: string;
  days?: string;
  sections: MenuSection[];
};

const timeBlocks: TimeBlock[] = [
  {
    icon: "🍱",
    period: "ランチタイム",
    time: "10:00〜14:00",
    sections: [
      {
        title: "お弁当メニュー",
        items: [
          { name: "唐揚げ弁当",     price: "680", img: "karaage-bento" },
          { name: "牛スタミナ弁当", price: "820", img: "gyu-stamina-bento" },
          { name: "のり弁当",       price: "580", img: "nori-bento" },
          { name: "チキン南蛮弁当", price: "720", img: "chicken-nanban" },
          { name: "おにぎり弁当",   price: "450", img: "onigiri-bento" },
          { name: "日替わり弁当",   price: "720", img: "higawari-bento", mystery: true },
        ],
      },
      {
        title: "予約注文",
        items: [
          { name: "盆栽弁当（小）", price: "980",  img: "bonsai-bento" },
          { name: "盆栽弁当（大）", price: "1280", img: "bonsai-bento-large" },
          { name: "初恋弁当",       price: "820",  img: "hatsukoi-bento" },
        ],
      },
      {
        title: "テイクアウト",
        items: [
          { name: "コロッケ（２個）",   price: "160", img: "korokke" },
          { name: "フライドポテト",     price: "260", note: "皮付き・皮無し選べます", img: "potato" },
          { name: "ずりフライ",         price: "250", img: "zuri-fry" },
          { name: "ハッシュドポテト",   price: "130", img: "hash-potato" },
        ],
      },
      {
        title: "追加注文",
        items: [
          { name: "味噌汁", price: "110" },
          { name: "お茶",   price: "160" },
        ],
      },
    ],
  },
  {
    icon: "🌙",
    period: "ディナータイム",
    time: "16:00〜20:00",
    days: "木・金・土曜日",
    sections: [
      {
        title: "お弁当メニュー",
        items: [
          { name: "チキン南蛮弁当", price: "720", img: "chicken-nanban" },
          { name: "唐揚げ弁当",     price: "680", img: "karaage-bento" },
          { name: "日替わり弁当",   price: "720", img: "higawari-bento", mystery: true },
        ],
      },
      {
        title: "テイクアウト",
        items: [
          { name: "コロッケ（２個）",       price: "160", img: "korokke" },
          { name: "フライドポテト",         price: "260", note: "皮付き・皮無し選べます", img: "potato" },
          { name: "ハッシュドポテト",       price: "130", img: "hash-potato" },
          { name: "ずりフライ",             price: "250", img: "zuri-fry" },
          { name: "唐揚げ（２個）",         price: "190", img: "karaage" },
          { name: "ヤンニョムチキン（２個）", price: "360", img: "yangnyeom-chicken" },
          { name: "クリスピーチキン（２個）", price: "330", img: "crispy-chicken" },
        ],
      },
      {
        title: "追加注文",
        items: [
          { name: "味噌汁", price: "110" },
          { name: "お茶",   price: "160" },
        ],
      },
    ],
  },
];

function ItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="flex items-center gap-4 py-3" style={{ borderBottom: "1px dotted #DDD8D0" }}>
      {/* サムネイル（クリックで拡大） */}
      <MenuThumb img={item.img} name={item.name} price={item.price} from={item.from} mystery={item.mystery} />

      {/* 品名・価格 */}
      <div className="flex-1 flex items-baseline gap-3 min-w-0">
        <span className="text-sm shrink-0" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>
          {item.name}
        </span>
        {item.note && (
          <span className="text-[10px] shrink-0" style={{ color: "#8A7D72" }}>
            （{item.note}）
          </span>
        )}
        <span className="flex-1" style={{ borderBottom: "1px dotted #DDD8D0", transform: "translateY(-0.25rem)" }} />
        <span className="shrink-0" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          <span className="font-bold" style={{ color: "#1A1208" }}>¥{item.price}</span>
          {item.from && <span className="text-xs" style={{ color: "#8A7D72" }}>〜</span>}
        </span>
      </div>
    </li>
  );
}

function Section({ section }: { section: MenuSection }) {
  return (
    <div className="mb-8 last:mb-0">
      <div className="flex items-center gap-3 mb-1">
        <span className="hanko" style={{ fontSize: "0.6rem" }}>{section.title}</span>
      </div>
      <ul>
        {section.items.map((item) => (
          <ItemRow key={item.name} item={item} />
        ))}
      </ul>
    </div>
  );
}

function TimeBlockCard({ block }: { block: TimeBlock }) {
  return (
    <section className="paper-card overflow-hidden">
      {/* 帯：時間帯ヘッダー */}
      <div
        className="px-6 py-5 flex items-center gap-4"
        style={{ backgroundColor: "#F4F0E8", borderBottom: "1px solid #DDD8D0", borderTop: "2px solid #8B1A1A" }}
      >
        <span style={{ fontSize: "1.6rem", opacity: 0.85 }}>{block.icon}</span>
        <div>
          <h2 className="font-bold" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "1.1rem", letterSpacing: "0.1em" }}>
            {block.period}
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "#8A7D72", fontFamily: "'Noto Serif JP', serif", letterSpacing: "0.05em" }}>
            {block.days ? `${block.days}　` : ""}{block.time}
          </p>
        </div>
      </div>
      {/* 本文 */}
      <div className="px-6 py-7">
        {block.sections.map((section) => (
          <Section key={section.title} section={section} />
        ))}
      </div>
    </section>
  );
}

export default function MenuPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">

      {/* ページヘッダー */}
      <div className="text-center mb-14">
        <p className="en-label mb-2">MENU</p>
        <h1
          className="font-bold mb-5"
          style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "2rem", letterSpacing: "0.18em" }}
        >
          お品書き
        </h1>
        <div style={{ width: "2rem", height: "1px", backgroundColor: "#8B1A1A", opacity: 0.55, margin: "0 auto 1rem" }} />
        <p className="text-xs" style={{ color: "#8A7D72", letterSpacing: "0.05em" }}>
          すべて税込価格です。仕入れ状況によりメニューが変わる場合があります。
        </p>
      </div>

      <div className="space-y-8 mb-14">
        {timeBlocks.map((block) => (
          <TimeBlockCard key={block.period} block={block} />
        ))}
      </div>

      {/* 注記 */}
      <div className="p-6 text-xs leading-loose" style={{ backgroundColor: "rgba(244,240,232,0.6)", border: "1px solid #DDD8D0" }}>
        <p className="font-bold mb-2" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>ご注意事項</p>
        <ul className="space-y-1" style={{ color: "#8A7D72" }}>
          <li>・ アレルギーのある方は事前にご相談ください。</li>
          <li>・ 「予約注文」の品は前日までのご予約をお願いします。</li>
          <li>・ ディナータイムは木・金・土曜日のみの営業です。</li>
          <li>・ 水・日曜日は定休日です（事前注文のみ承ります）。</li>
        </ul>
      </div>
    </div>
  );
}
