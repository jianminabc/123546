import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Cases from "@/components/Cases";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Elegance Furniture | 頂級實木家具出口</title>
        <meta
          name="description"
          content="結合傳統工藝與現代設計的頂級實木家具出口商。專業的國際物流配送，為全球客戶打造完美家具。"
        />
        <meta
          name="keywords"
          content="家具出口, 實木家具, 餐桌椅, 衣櫃, 書架, furniture export, wood furniture"
        />
      </Helmet>

      <main className="min-h-screen">
        <Header />
        <Hero />
        <Products />
        <Features />
        <Cases />
        <About />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Index;
