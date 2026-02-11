"use client";

import { motion } from 'framer-motion';

export default function BrandStory() {
  return (
    <section className="bg-background py-20">
      <div className="container max-w-4xl mx-auto text-center px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6"
        >
          Excellence in Every Bite of Our Sweets, Snacks, and Treats
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-body text-base md:text-lg text-foreground/80 leading-relaxed"
        >
          With over three decades of expertise in crafting heritage sweets, we bring authentic taste of Royal India to your homes. Our commitment to quality and tradition makes every bite a celebration of India&apos;s rich culinary heritage.
        </motion.p>
      </div>
    </section>
  );
}