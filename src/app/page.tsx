import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Concept from "@/components/Concept";
import Access from "@/components/Access";
import Footer from "@/components/Footer";

/* トップページ：全セクションを組み合わせる */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Menu />
        <Concept />
        <Access />
      </main>
      <Footer />
    </>
  );
}
