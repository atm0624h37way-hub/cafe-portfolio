/* コンセプト・Aboutセクション：カフェのストーリーとこだわり */

/* 数値ハイライトの型定義 */
type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "15+", label: "産地" },
  { value: "08:00", label: "OPEN" },
  { value: "100%", label: "手作り" },
];

export default function Concept() {
  return (
    <section
      id="concept"
      className="py-24 md:py-32 bg-cafe-dark text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* テキスト側 */}
          <div>
            <p className="text-cafe-accent text-xs tracking-[0.4em] uppercase mb-6">
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide leading-tight mb-8">
              CONCEPT
              <br />& ABOUT
            </h2>
            <div className="w-12 h-px bg-cafe-accent/60 mb-10" />

            {/* こだわりのテキスト */}
            <div className="space-y-6 text-white/60 leading-[2] text-sm">
              <p>
                Lumière は「光」を意味するフランス語。
                <br />
                コーヒー一杯が持つ力を信じ、
                <br />
                あなたの一日に小さな光を届けることをテーマに生まれたカフェです。
              </p>
              <p>
                産地にこだわったシングルオリジンのコーヒー豆を、
                <br />
                バリスタが丁寧にドリップ。
                <br />
                素材本来の風味と、ゆっくりとした時間をお楽しみください。
              </p>
              <p>
                都市の喧騒から少し離れた静かな空間で、
                <br />
                自分だけの特別な時間を過ごしてほしい。
                <br />
                そんな想いを込めて、一杯一杯を丁寧にお作りしています。
              </p>
            </div>
          </div>

          {/* ビジュアル側：装飾ボックス */}
          <div className="relative h-80 md:h-[480px]">
            {/* 背景の四角 */}
            <div className="w-full h-full bg-cafe-brown/20 rounded-sm" />

            {/* 大きなアルファベット装飾 */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <p className="font-display text-[14rem] md:text-[18rem] text-white/5 select-none leading-none">
                L
              </p>
            </div>

            {/* 枠線の装飾 */}
            <div className="absolute -top-4 -right-4 w-full h-full border border-cafe-accent/20 rounded-sm" />

            {/* 数値ハイライトカード */}
            <div className="absolute bottom-6 left-6 right-6 bg-cafe-dark/80 backdrop-blur-sm p-5">
              <div className="grid grid-cols-3 gap-4 text-center">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl text-cafe-accent">
                      {stat.value}
                    </p>
                    <p className="text-white/40 text-xs tracking-widest mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
