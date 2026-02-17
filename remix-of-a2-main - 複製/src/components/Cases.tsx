import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import productDining from "@/assets/product-dining.jpg";
import productWardrobe from "@/assets/product-wardrobe.jpg";
import productShelf from "@/assets/product-shelf.jpg";

const cases = [
  {
    id: 1,
    title: "日本東京五星飯店",
    category: "商業空間",
    description: "為東京頂級酒店提供全套實木家具，打造溫馨優雅的住宿體驗",
    image: productDining,
  },
  {
    id: 2,
    title: "上海私人別墅",
    category: "住宅空間",
    description: "完整規劃別墅全屋家具，從客廳到臥室的整體設計方案",
    image: productWardrobe,
  },
  {
    id: 3,
    title: "香港設計展覽",
    category: "展覽空間",
    description: "參與國際設計展，展示最新的原木家具設計系列",
    image: productShelf,
  },
];

const Cases = () => {
  return (
    <section id="cases" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] text-accent uppercase mb-4">
            Our Projects
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-medium mb-4">
            應用案例
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            我們的家具已遍布全球，為各類空間注入溫暖與品味
          </p>
        </motion.div>

        {/* Cases Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-background font-medium">查看詳情</span>
                  <ArrowRight className="w-5 h-5 text-background" />
                </div>
              </div>
              <p className="text-xs tracking-[0.2em] text-accent uppercase mb-2">
                {item.category}
              </p>
              <h3 className="font-heading text-xl font-medium mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cases;
