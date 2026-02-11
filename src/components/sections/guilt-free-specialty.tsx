"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const specialtyItems = [
  {
    name: "Ajmeri Kalakand",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/AJMER_KALAKAND-29.png",
  },
  {
    name: "Motichoor Laddu",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Motichoor_Laddu-30.png",
  },
  {
    name: "Mysore Pak",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Mysore_Pak_0e3d7d6a-2f73-4c9c-8db3-1955e46d0388.png",
  },
];

const GuiltFreeSpecialty = () => {
  return (
    <section className="bg-background py-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Guilt Free Range */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-8 overflow-hidden group hover:shadow-xl transition-shadow duration-300"
          >
            <motion.div 
              className="absolute top-4 right-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/Guilt_Free_Sweets_top_icon_8e04c652-9c48-4fdd-92ed-440d9ef25c5d-10.svg"
                alt="Guilt Free Icon"
                width={60}
                height={60}
                className="opacity-20"
              />
            </motion.div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Guilt Free Range
            </h2>
            <p className="font-body text-base text-muted-foreground mb-6">
              Indulge in our sugar-free treats without compromising on taste. Perfect for health-conscious celebrations.
            </p>
            <motion.div 
              className="relative h-64 mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/guilt-free-28.png"
                alt="Guilt Free Sweets"
                fill
                className="object-contain"
              />
            </motion.div>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-105">
              <Link href="https://www.anandsweets.in/collections/guilt-free">Shop Guilt Free Sweets</Link>
            </Button>
          </motion.div>

          {/* Our Speciality */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="bg-card rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Speciality
            </h2>
            <p className="font-body text-base text-muted-foreground mb-8">
              Handmade sweet confections crafted with passion and premium ingredients
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {specialtyItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="text-center"
                >
                  <div className="relative h-24 mb-2">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <p className="font-body text-xs text-foreground">{item.name}</p>
                </motion.div>
              ))}
            </div>
            <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105">
              <Link href="https://www.anandsweets.in/collections/sweets">See All</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GuiltFreeSpecialty;