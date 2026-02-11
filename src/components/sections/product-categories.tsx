"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

interface Category {
  name: string;
  productCount: number;
  imageUrl: string | null;
  href: string;
}

const categories: Category[] = [
  {
    name: "Biscottis",
    productCount: 9,
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Biscottis-9.png",
    href: "https://www.anandsweets.in/collections/indian-biscotti",
  },
  {
    name: "Guilt Free",
    productCount: 17,
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Guilt_Free_65937c6e-a8e3-4a76-92a1-ff12efab4168-4.png",
    href: "https://www.anandsweets.in/collections/guilt-free",
  },
  {
    name: "Snacks",
    productCount: 41,
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Snacks-5.gif",
    href: "https://www.anandsweets.in/collections/snacks",
  },
  {
    name: "Sweets",
    productCount: 50,
    imageUrl: null,
    href: "https://www.anandsweets.in/collections/sweets",
  },
  {
    name: "Sweets Gifting",
    productCount: 10,
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Gifting-7.gif",
    href: "https://www.anandsweets.in/collections/sweets-gifting",
  },
  {
    name: "Dry Fruits",
    productCount: 16,
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Dry_Fruits_3fe07210-51c4-4120-b01c-49c27b8eb02b-8.png",
    href: "https://www.anandsweets.in/collections/dry-fruits",
  },
];

const CategoryCard = ({ category, index }: { category: Category; index: number }) => {
  return (
    <motion.a 
      href={category.href} 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className="group block h-full bg-card rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.1)] overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl"
    >
      <div className="relative overflow-hidden aspect-[3/2]">
        {category.imageUrl ? (
          <Image
            src={category.imageUrl}
            alt={category.name}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            sizes="(max-width: 640px) 80vw, (max-width: 768px) 45vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0.5 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-6xl"
            >
              🍬
            </motion.div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            ✨
          </motion.div>
        </motion.div>
      </div>
      <div className="p-8 text-center">
        <motion.h3 
          className="font-heading text-2xl font-semibold text-foreground transition-colors group-hover:text-primary"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          {category.name}
        </motion.h3>
        <motion.p 
          className="font-body text-sm text-muted-foreground mt-1"
          initial={{ opacity: 0.7 }}
          whileHover={{ opacity: 1 }}
        >
          {category.productCount} Products
        </motion.p>
        <motion.div
          className="mt-4 inline-flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ x: -10 }}
          whileHover={{ x: 0 }}
        >
          Explore Collection →
        </motion.div>
      </div>
    </motion.a>
  );
};

const ProductCategories = () => {
  return (
    <section className="bg-background py-20">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-4xl font-semibold text-foreground mb-12"
        >
          Shop Our Range
        </motion.h2>
        <ul className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory 
                       md:grid md:grid-cols-2 md:mx-0 md:px-0 md:overflow-visible md:pb-0 md:snap-none 
                       lg:grid-cols-3
                       [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {categories.map((category, index) => (
            <li key={category.name} className="flex-shrink-0 w-[80%] sm:w-[45%] md:w-full snap-start">
              <CategoryCard category={category} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProductCategories;