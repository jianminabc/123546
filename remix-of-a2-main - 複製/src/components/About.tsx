import { motion } from "framer-motion";
import heroImage from "@/assets/hero-furniture.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src={heroImage}
              alt="關於我們"
              className="w-full aspect-[4/3] object-cover rounded-lg"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-lg flex items-center justify-center">
              <div className="text-center text-accent-foreground">
                <p className="font-heading text-3xl font-bold">30+</p>
                <p className="text-sm">年經驗</p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-sm tracking-[0.3em] text-accent uppercase mb-4">
              About Us
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-medium mb-6">
              關於我們
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Elegance Furniture 成立於1993年，三十年來始終堅持以頂級原木材料與精湛工藝，
              為全球客戶打造獨一無二的家具作品。
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              我們的工匠團隊傳承傳統木工技藝，結合現代設計理念，每一件作品都融入了
              對細節的極致追求。從材料選擇到成品出廠，我們嚴格把控每一個環節，
              確保交付給客戶的是最完美的家具。
            </p>
            
            <div className="grid grid-cols-3 gap-8">
              <div>
                <p className="font-heading text-3xl font-bold text-foreground mb-1">50+</p>
                <p className="text-sm text-muted-foreground">出口國家</p>
              </div>
              <div>
                <p className="font-heading text-3xl font-bold text-foreground mb-1">1000+</p>
                <p className="text-sm text-muted-foreground">合作客戶</p>
              </div>
              <div>
                <p className="font-heading text-3xl font-bold text-foreground mb-1">5000+</p>
                <p className="text-sm text-muted-foreground">產品款式</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
