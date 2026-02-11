"use client";

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  images: string[];
  sizes?: string[];
  quickAdd?: boolean;
  unitPriceLabel?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Anand Mysore pak",
    price: 260,
    images: [
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Mysore_Pak_200g_FOP-14.png",
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/MysorePak-15.png"
    ],
    sizes: ["200g", "500g"],
  },
  {
    id: 2,
    name: "Mysore Pak Celebration Tin",
    price: 545,
    images: [
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Mysore_pak_Celebration-16.jpg"
    ],
    sizes: ["500g"],
  },
  {
    id: 3,
    name: "Jaggery Mysore Pak",
    price: 280,
    images: [
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/JaggeryMysorePak_FOP_1-17.png",
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Jaggery_Mysore_Pak_BOP_1-18.png"
    ],
    quickAdd: true,
  },
  {
    id: 4,
    name: "Kaju Mysore Pak",
    price: 280,
    images: [
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Kaju_Mysore_Pak_FOP-19.png",
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Kaju_Mysore_Pak_BOP-20.png"
    ],
    sizes: ["200g"],
  },
    {
    id: 5,
    name: "Anand Mysore Pak Trilogy Pack",
    price: 645,
    images: [
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/MysorepakTrilogyTop-21.jpg"
    ],
    sizes: ["500g"],
  },
  {
    id: 6,
    name: "Anand Dry Fruit Mysore Pak",
    price: 280,
    images: [
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Front_2-22.jpg",
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Back_2-23.jpg"
    ],
    sizes: ["200g", "500g"],
  },
  {
    id: 7,
    name: "Majestic mosaic Assorted Sweets Gift Box",
    price: 1250,
    images: [
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Gift_Box_1.1-24.png"
    ],
    sizes: ["1KG"],
    unitPriceLabel: "per 1KG",
  },
];

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : '');

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="w-[280px] flex-shrink-0 snap-start bg-card rounded-lg flex flex-col group/card shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative">
        <a href="#" className="block aspect-square relative overflow-hidden rounded-t-lg">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={280}
            height={280}
            className="object-cover w-full h-full transition-all duration-500 group-hover/card:opacity-0 group-hover/card:scale-110"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={product.name}
              width={280}
              height={280}
              className="object-cover w-full h-full absolute inset-0 opacity-0 transition-all duration-500 group-hover/card:opacity-100 group-hover/card:scale-110"
            />
          )}
        </a>
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="absolute top-3 left-3 bg-foreground/80 text-background text-[11px] font-medium px-2.5 py-1 rounded-[3px]"
        >
          Sold Out
        </motion.div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-heading text-lg text-deep-navy font-semibold leading-tight h-14">
          {product.name}
        </h3>
        <div className="flex items-baseline mt-1">
          <p className="text-price text-deep-navy font-semibold">
            <span className="text-base">₹</span> {product.price.toLocaleString('en-IN')}
          </p>
          {product.unitPriceLabel && <span className="text-xs text-muted-foreground ml-1">/ {product.unitPriceLabel}</span>}
        </div>
        <div className="mt-4 h-10">
          {product.sizes && (
            <Select value={selectedSize} onValueChange={setSelectedSize}>
              <SelectTrigger className="w-full text-sm text-foreground transition-all hover:border-primary">
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {product.sizes.map(size => (
                  <SelectItem key={size} value={size}>{size}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
        <div className="mt-auto pt-6 flex items-center gap-3">
          <div className="flex items-center border border-input rounded-md h-12 bg-background transition-all hover:border-primary hover:shadow-sm">
            <Button variant="ghost" size="icon" className="h-full w-10 text-muted-foreground hover:bg-accent hover:text-primary transition-colors rounded-l-md" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
              <Minus size={16} />
            </Button>
            <span className="px-3 py-2 text-sm font-semibold text-foreground min-w-[40px] text-center">{quantity}</span>
            <Button variant="ghost" size="icon" className="h-full w-10 text-muted-foreground hover:bg-accent hover:text-primary transition-colors rounded-r-md" onClick={() => setQuantity(q => q + 1)}>
              <Plus size={16} />
            </Button>
          </div>
          <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12 px-6 rounded-md transition-all hover:scale-[1.02] hover:shadow-md">
            {product.quickAdd ? 'Quick Add' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

const MysorePakCollection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-center md:justify-between items-center mb-10">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl md:text-[36px] font-semibold text-deep-navy text-center md:text-left leading-tight"
          >
            Explore Royalty This Dasara with our Signature Mysore Pak&nbsp;Collection
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden md:flex items-center space-x-4"
          >
            <Button variant="outline" size="icon" onClick={() => scroll('left')} className="rounded-full w-10 h-10 border-deep-navy/40 text-deep-navy hover:bg-deep-navy/5 transition-all hover:scale-110">
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => scroll('right')} className="rounded-full w-10 h-10 border-deep-navy/40 text-deep-navy hover:bg-deep-navy/5 transition-all hover:scale-110">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </motion.div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto space-x-6 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button asChild className="bg-deep-navy text-white hover:bg-deep-navy/90 px-10 py-6 text-base font-medium rounded-md h-auto transition-all hover:scale-105 hover:shadow-lg">
            <Link href="/collections/mysore-pak">Explore Now</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default MysorePakCollection;