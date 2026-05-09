/* アクセス・店舗情報セクション */

/* 店舗情報1行の型定義 */
type InfoItem = {
  label: string;
  value: string | string[];
};

const storeInfo: InfoItem[] = [
  { label: "住所", value: "東京都渋谷区代官山町 1-23 Lumière Bldg." },
  {
    label: "営業時間",
    value: ["平日　08:00 – 20:00", "土日祝　09:00 – 21:00"],
  },
  { label: "定休日", value: "火曜日" },
  { label: "TEL", value: "03-XXXX-XXXX" },
  { label: "Instagram", value: "@lumiere.cafe" },
];

export default function Access() {
  return (
    <section id="access" className="py-24 md:py-32 bg-cafe-cream">
      <div className="max-w-6xl mx-auto px-6">
        {/* セクションヘッダー */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-cafe-accent text-xs tracking-[0.4em] uppercase mb-4">
            Find Us
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cafe-dark tracking-wide">
            ACCESS
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="w-12 h-px bg-cafe-accent/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-cafe-accent/40" />
            <div className="w-12 h-px bg-cafe-accent/40" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* 地図プレースホルダー */}
          <div className="relative h-72 md:h-full min-h-80 bg-cafe-light rounded-sm overflow-hidden">
            {/* 地図アイコンと文字 */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-cafe-brown/40">
              <svg
                className="w-12 h-12 mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <p className="text-sm tracking-widest">MAP</p>
              <p className="text-xs tracking-wide mt-1">東京都渋谷区代官山町</p>
            </div>
            {/* 内枠の装飾ライン */}
            <div className="absolute inset-5 border border-cafe-brown/15 rounded-sm" />
          </div>

          {/* 店舗情報リスト */}
          <div className="space-y-0">
            {storeInfo.map((info) => (
              <div
                key={info.label}
                className="flex gap-8 py-6 border-b border-cafe-light"
              >
                {/* ラベル */}
                <p className="text-cafe-accent text-xs tracking-widest w-20 shrink-0 pt-0.5">
                  {info.label}
                </p>
                {/* 値 */}
                <div>
                  {Array.isArray(info.value) ? (
                    info.value.map((v) => (
                      <p
                        key={v}
                        className="text-cafe-dark text-sm leading-relaxed"
                      >
                        {v}
                      </p>
                    ))
                  ) : (
                    <p className="text-cafe-dark text-sm leading-relaxed">
                      {info.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
