import { motion } from "framer-motion";
import { Award, Leaf, Shield, Truck } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "頂級工藝",
    description: "傳承數十年的精湛工藝，每一處細節都經過匠人的精心雕琢",
  },
  {
    icon: Leaf,
    title: "天然原木",
    description: "嚴選來自認證林場的優質原木，確保永續環保與卓越品質",
  },
  {
    icon: Shield,
    title: "品質保證",
    description: "通過國際品質認證，提供完善的售後服務與保固承諾",
  },
  {
    icon: Truck,
    title: "全球配送",
    description: "專業的國際物流合作夥伴，確保產品安全送達世界各地",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 lg:py-32 bg-secondary">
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
            Why Choose Us
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-medium mb-4">
            設計優勢
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            堅持品質、追求卓越，這是我們不變的承諾
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-background rounded-full flex items-center justify-center shadow-soft group-hover:shadow-elevated transition-shadow duration-300">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-heading text-xl font-medium mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
