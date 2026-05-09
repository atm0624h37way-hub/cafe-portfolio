import Image from "next/image";

/* メニューセクション：写真カード形式でドリンクとフードを紹介 */

/* メニューアイテムの型定義 */
type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string;
  imageAlt: string;
};

/* メニューカテゴリの型定義 */
type MenuCategory = {
  category: string;
  label: string;
  items: MenuItem[];
};

const menuData: MenuCategory[] = [
  {
    category: "DRINKS",
    label: "ドリンク",
    items: [
      {
        name: "エスプレッソ",
        description: "深煎り豆の凝縮された風味",
        price: "¥450",
        image:
          "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80",
        imageAlt: "エスプレッソ",
      },
      {
        name: "カプチーノ",
        description: "なめらかなミルクフォームと香り高いエスプレッソ",
        price: "¥580",
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
        imageAlt: "カプチーノ",
      },
      {
        name: "カフェラテ",
        description: "まろやかで飲みやすい定番ラテ",
        price: "¥600",
        image:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
        imageAlt: "カフェラテ",
      },
      {
        name: "抹茶ラテ",
        description: "宇治抹茶を使った和のラテ",
        price: "¥620",
        image:
          "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
        imageAlt: "抹茶ラテ",
      },
    ],
  },
  {
    category: "FOOD",
    label: "フード",
    items: [
      {
        name: "バタースコーン",
        description: "毎朝焼き上げるサクサクのスコーン",
        price: "¥380",
        image:
          "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
        imageAlt: "バタースコーン",
      },
      {
        name: "バナナケーキ",
        description: "完熟バナナの自然な甘みを活かしたケーキ",
        price: "¥480",
        image:
          "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80",
        imageAlt: "バナナケーキ",
      },
      {
        name: "チーズトースト",
        description: "とろけるチーズと自家製パンの組み合わせ",
        price: "¥520",
        image:
          "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=600&q=80",
        imageAlt: "チーズトースト",
      },
      {
        name: "シーズナルタルト",
        description: "旬のフルーツを使った季節限定タルト",
        price: "¥550",
        image:
          "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
        imageAlt: "シーズナルタルト",
      },
      {
        name: "クラブサンドイッチ",
        description: "野菜とチキンたっぷりの食べ応えあるサンドイッチ",
        price: "¥680",
        image:
          "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
        imageAlt: "クラブサンドイッチ",
      },
      {
        name: "トマトクリームパスタ",
        description: "完熟トマトと生クリームの濃厚ソース",
        price: "¥950",
        image:
          "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=600&q=80",
        imageAlt: "トマトクリームパスタ",
      },
      {
        name: "リコッタパンケーキ",
        description: "ふわふわ食感のリコッタ入りパンケーキ",
        price: "¥780",
        image:
          "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=600&q=80",
        imageAlt: "リコッタパンケーキ",
      },
      {
        name: "グリーンサラダ",
        description: "新鮮な季節野菜と自家製ドレッシング",
        price: "¥480",
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
        imageAlt: "グリーンサラダ",
      },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-cafe-cream">
      <div className="max-w-6xl mx-auto px-6">
        {/* セクションヘッダー */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-cafe-accent text-xs tracking-[0.4em] uppercase mb-4">
            Our Menu
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-cafe-dark tracking-wide">
            MENU
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="w-12 h-px bg-cafe-accent/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-cafe-accent/40" />
            <div className="w-12 h-px bg-cafe-accent/40" />
          </div>
        </div>

        {/* カテゴリごとにグリッド表示 */}
        {menuData.map((cat) => (
          <div key={cat.category} className="mb-16 md:mb-20">
            {/* カテゴリヘッダー */}
            <div className="flex items-center gap-3 mb-8">
              <h3 className="font-display text-2xl text-cafe-dark tracking-widest">
                {cat.category}
              </h3>
              <span className="text-cafe-brown/50 text-sm tracking-wider">
                {cat.label}
              </span>
              <div className="flex-1 h-px bg-cafe-accent/30" />
            </div>

            {/* 写真カードのグリッド */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {cat.items.map((item) => (
                <div
                  key={item.name}
                  className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  {/* 商品写真 */}
                  <div className="relative h-44 md:h-52 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* 商品情報 */}
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-1.5">
                      <p className="text-cafe-dark font-medium text-sm">
                        {item.name}
                      </p>
                      <span className="font-display text-base text-cafe-brown shrink-0 ml-2">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-cafe-brown/50 text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
