import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "店舗情報・アクセス",
  description: "BONSAI KITCHEN TAKAMATSU は高松市田町3-20。ことでん「片原町駅」より徒歩5分。営業時間・地図・お問い合わせ（TEL 087-873-2229）をご案内します。",
  alternates: { canonical: "/access" },
};

export default function AccessPage() {
  const { contact, hours } = siteConfig;

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      <div className="text-center mb-14">
        <p className="en-label mb-2">ACCESS</p>
        <h1
          className="font-bold mb-5"
          style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208", fontSize: "2rem", letterSpacing: "0.18em" }}
        >
          店舗情報・アクセス
        </h1>
        <div style={{ width: "2rem", height: "1px", backgroundColor: "#8B1A1A", opacity: 0.55, margin: "0 auto" }} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">

        {/* 店舗情報 */}
        <div>
          <div className="wa-divider mb-6">
            <h2 className="font-bold text-sm" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>
              店舗情報
            </h2>
          </div>
          <dl className="space-y-4">
            {[
              { label: "店名",     value: siteConfig.name },
              { label: "住所",     value: `${contact.address.zip}\n${contact.address.full}` },
              { label: "電話番号", value: `${contact.phone}（店舗）\n${contact.phoneMobile}（携帯）` },
              { label: "メール",   value: contact.email },
              { label: "営業時間", value: `${hours.lunch.label} ${hours.lunch.time}\n（${hours.lunch.days}）\n${hours.dinner.label} ${hours.dinner.time}\n（${hours.dinner.days}）` },
              { label: "定休日",   value: "不定休" },
              { label: "駐車場",   value: "無し。近隣の駐車場をご利用ください。" },
            ].map((row) => (
              <div key={row.label} className="flex gap-5">
                <dt
                  className="shrink-0 w-20 text-xs pt-0.5"
                  style={{ color: "#8A7D72", fontFamily: "'Noto Serif JP', serif" }}
                >
                  {row.label}
                </dt>
                <dd
                  className="text-sm whitespace-pre-line leading-loose"
                  style={{ color: "#1A1208" }}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 営業時間 */}
        <div>
          <div className="wa-divider mb-6">
            <h2 className="font-bold text-sm" style={{ fontFamily: "'Noto Serif JP', serif", color: "#1A1208" }}>
              営業時間
            </h2>
          </div>
          {/* 曜日ごとの営業時間 */}
          <div className="paper-card overflow-hidden mb-4">
            <ul>
              {hours.weekly.map((d) => (
                <li
                  key={d.day}
                  className="flex items-start justify-between gap-4 px-5 py-3 border-b last:border-b-0"
                  style={{ borderColor: "#ECEAE5", backgroundColor: d.closed ? "rgba(244,240,232,0.5)" : "transparent" }}
                >
                  <span
                    className="text-sm shrink-0"
                    style={{ fontFamily: "'Noto Serif JP', serif", color: d.closed ? "#8A7D72" : "#1A1208", minWidth: "3.5rem", letterSpacing: "0.06em" }}
                  >
                    {d.day}
                  </span>
                  <span
                    className="text-sm text-right leading-relaxed"
                    style={{ fontFamily: "'Noto Serif JP', serif", color: d.closed ? "#8A7D72" : "#1A1208" }}
                  >
                    {d.closed
                      ? hours.closedNote
                      : d.slots.map((s, i) => (
                          <span key={s}>
                            {i > 0 && <br />}
                            {s}
                          </span>
                        ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs leading-loose" style={{ color: "#8A7D72" }}>
            ※ 水・日曜日は定休日です。事前のご注文は承ります。<br />
            ※ 年末年始・お盆等は臨時休業することがございます。<br />
            詳しくはインスタグラムをご確認してください。
          </p>
        </div>
      </div>

      {/* 地図 */}
      <div className="paper-card overflow-hidden mb-8">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3294.5178300840844!2d134.04588357643277!3d34.33729687305103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3553eb9787667921%3A0xed437c4a14235aa0!2z44CSNzYwLTAwNTMg6aaZ5bed55yM6auY5p2-5biC55Sw55S677yT4oiS77yS77yQ!5e0!3m2!1sja!2sjp!4v1782390651880!5m2!1sja!2sjp"
          width="100%"
          height="450"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}
