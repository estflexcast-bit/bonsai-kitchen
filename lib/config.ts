export const siteConfig = {
  name: "BONSAI KITCHEN",
  tagline: "手作り弁当の専門店",
  description: "毎日丁寧に作る手作り弁当。ご注文は公式LINEから。",

  contact: {
    phone: "087-873-2229",         // 店舗
    phoneMobile: "090-9550-6738",  // 携帯
    email: "info@bonsaikitchen.jp",
    address: {
      zip: "〒760-0053",
      full: "香川県高松市田町3-20",
      nearest: "ことでん「片原町駅」より徒歩5分",
    },
  },

  lineUrl: "https://lin.ee/sXnPFvc",

  hours: {
    lunch:  { icon: "🍱", label: "ランチタイム",   days: "月・火・木・金・土曜日", time: "10:00〜14:00" },
    dinner: { icon: "🌙", label: "ディナータイム", days: "木・金・土曜日",         time: "16:00〜20:00" },
    // 週間スケジュール（月曜始まり）
    weekly: [
      { day: "月曜日", slots: ["10:00〜14:00"],                  closed: false },
      { day: "火曜日", slots: ["10:00〜14:00"],                  closed: false },
      { day: "水曜日", slots: [],                                closed: true  },
      { day: "木曜日", slots: ["10:00〜14:00", "16:00〜20:00"], closed: false },
      { day: "金曜日", slots: ["10:00〜14:00", "16:00〜20:00"], closed: false },
      { day: "土曜日", slots: ["10:00〜14:00", "16:00〜20:00"], closed: false },
      { day: "日曜日", slots: [],                                closed: true  },
    ],
    closedNote: "定休日（事前注文のみ）",
  },

  orderNote: "前日12時までのご注文で翌日のお弁当をご用意します。",
};
