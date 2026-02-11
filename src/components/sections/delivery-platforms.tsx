"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

const platforms = [
  {
    name: "Instamart",
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/instamart-1-15.svg",
  },
  {
    name: "Zomato",
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/zomato-1-16.svg",
  },
  {
    name: "Amazon",
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/amazon_88159abc-ad8d-448f-9ef9-d1e85a78faf2-17.svg",
  },
  {
    name: "Swiggy",
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/swiggy-1-18.svg",
  },
  {
    name: "Zepto",
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/zepto-1-19.svg",
  },
  {
    name: "Blinkit",
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/blinkit-1-20.svg",
  },
];

const DeliveryPlatforms = () => {
  return (
    <section className="bg-background py-20">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-3">
            We Are Also Available On
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Same day delivery in bangalore
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {platforms.map((platform, index) => (
            <motion.a
              key={platform.name}
              href="#"
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ scale: 1.15, y: -8 }}
              className="flex items-center justify-center p-6 bg-card rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary"
            >
              <Image
                src={platform.logo}
                alt={platform.name}
                width={120}
                height={50}
                className="object-contain h-10 w-auto"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliveryPlatforms;