import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import productDining from "@/assets/product-dining.jpg";
import productWardrobe from "@/assets/product-wardrobe.jpg";
import productShelf from "@/assets/product-shelf.jpg";

const products = [
  {
    id: 1,
    title: "餐廳系列",
    subtitle: "Dining Collection",
    description: "優雅的實木餐桌椅，為您的用餐空間增添溫馨氛圍",
    image: productDining,
  },
  {
    id: 2,
    title: "臥室系列",
    subtitle: "Bedroom Collection",
    description: "精緻衣櫃與床架，打造舒適安逸的私人空間",
    image: productWardrobe,
  },
  {
    id: 3,
    title: "收納系列",
    subtitle: "Storage Collection",
    description: "多功能書架與櫃體，完美結合實用與美學",
    image: productShelf,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Products = () => {
  return (
    <section id="products" className="py-24 lg:py-32 bg-background">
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
            Our Collections
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-medium mb-4">
            產品系列
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            每一件家具都經過精心設計與嚴格品控，只為呈現最完美的作品
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                <div className="absolute top-4 right-4 w-10 h-10 bg-background rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-5 h-5 text-foreground" />
                </div>
              </div>
              <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-2">
                {product.subtitle}
              </p>
              <h3 className="font-heading text-2xl font-medium mb-2">
                {product.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {product.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
