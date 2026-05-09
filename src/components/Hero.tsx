import Image from "next/image";

/* ファーストビュー：店舗の雰囲気が伝わるフルスクリーン画像セクション */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 背景画像：温かみのあるカフェ内装 */}
      <Image
        src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=85"
        alt="カフェの店内"
        fill
        priority
        className="object-cover object-center"
      />

      {/* 暗めのオーバーレイで文字を読みやすく */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* メインコンテンツ */}
      <div className="relative z-10 text-center px-6">
        {/* サブタイトル */}
        <p className="text-cafe-accent text-xs tracking-[0.5em] mb-8 uppercase">
          Specialty Coffee &amp; Slow Time
        </p>

        {/* カフェ名 */}
        <h1 className="font-display text-7xl md:text-9xl lg:text-[11rem] text-white tracking-wider leading-none mb-8 drop-shadow-lg">
          Lumière
        </h1>

        {/* 装飾ライン */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-16 h-px bg-cafe-accent/60" />
          <div className="w-2 h-2 rounded-full bg-cafe-accent/60" />
          <div className="w-16 h-px bg-cafe-accent/60" />
        </div>

        {/* キャッチコピー */}
        <p className="text-white/80 text-sm md:text-base tracking-[0.2em] leading-loose mb-12 drop-shadow">
          一杯のコーヒーが、あなたの日常を特別にする
        </p>

        {/* メニューへのCTAボタン */}
        <a
          href="#menu"
          className="inline-block border border-cafe-accent/70 text-cafe-accent hover:bg-cafe-accent hover:text-cafe-dark px-12 py-3.5 text-xs tracking-widest transition-all duration-300"
        >
          MENU を見る
        </a>
      </div>

      {/* スクロールインジケーター */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-[10px] tracking-widest">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
