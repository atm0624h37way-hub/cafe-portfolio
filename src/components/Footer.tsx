/* フッター */
export default function Footer() {
  return (
    <footer className="bg-cafe-dark py-12 text-center">
      <p className="font-display text-2xl tracking-[0.2em] text-white mb-4">
        Lumière
      </p>
      <p className="text-white/25 text-xs tracking-widest">
        © {new Date().getFullYear()} Lumière Café. All rights reserved.
      </p>
    </footer>
  );
}
