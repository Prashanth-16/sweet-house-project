"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const collectionData = [
  {
    name: "Sweets Gifting",
    href: "https://www.anandsweets.in/collections/sweets-gifting",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Sweets_Gifting-13.jpg",
  },
  {
    name: "Dry Fruits Gifting",
    href: "https://www.anandsweets.in/collections/dry-fruits-gifting",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Dry_Fruit_Gifting-10.jpg",
  },
  {
    name: "Corporate Gifting",
    href: "https://www.anandsweets.in/collections/corporate-gifting",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Corparate_Gifting-11.jpg",
  },
  {
    name: "Classic Specials",
    href: "https://www.anandsweets.in/collections/classic-special-gifting",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Classic_Gifting-12.jpg",
  },
];

const DiwaliCollection = () => {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center font-heading text-4xl font-semibold text-foreground mb-12"
        >
          Explore Our Premium Diwali Collection
        </motion.h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-7xl mx-auto"
        >
          <CarouselContent className="-ml-6">
            {collectionData.map((item, index) => (
              <CarouselItem key={index} className="pl-6 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <motion.a 
                  href={item.href} 
                  className="block group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="relative overflow-hidden rounded-lg aspect-[0.75] shadow-lg transition-shadow duration-300 group-hover:shadow-2xl">
                    <Image
                      src={item.imageSrc}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-end justify-center p-4 bg-gradient-to-t from-black/30 to-transparent transition-all duration-300 group-hover:from-black/40">
                      <motion.div 
                        className="bg-card/90 backdrop-blur-sm py-2 px-8 rounded-md shadow-lg"
                        whileHover={{ scale: 1.05 }}
                      >
                        <h3 className="text-xl font-semibold font-heading text-foreground text-center">
                          {item.name}
                        </h3>
                      </motion.div>
                    </div>
                  </div>
                </motion.a>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden xl:flex h-12 w-12 bg-background/90 text-foreground border border-border hover:bg-background transition-all hover:scale-110" />
          <CarouselNext className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-10 hidden xl:flex h-12 w-12 bg-background/90 text-foreground border border-border hover:bg-background transition-all hover:scale-110" />
        </Carousel>
      </div>
    </section>
  );
};

export default DiwaliCollection;