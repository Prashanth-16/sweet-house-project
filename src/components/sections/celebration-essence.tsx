"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const giftBoxes = [
  {
    title: "Assorted Gift Boxes",
    description: "Choose from our exquisite Hand-picked premium gifting collection",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/ASSORTED_SWEETS_giftboxes-25.png",
    link: "https://www.anandsweets.in/collections/diwali-sweets-biscuits-gift-pack",
  },
  {
    title: "Dry Fruit Gift Boxes",
    description: "Sumptuous assortment of dry fruits & nuts packaged with a touch of Royalty",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Dry_FRuits_Giftboxes-26.png",
    link: "https://www.anandsweets.in/collections/diwali-dry-fruits-gift-pack",
  },
  {
    title: "Souvenir Gift Boxes",
    description: "This collection is our ode to the beauty and culture of India- each box has a story to tell",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Gift_Box_a21aead8-2d4a-4e5f-aeeb-929d6db24f77-27.png",
    link: "https://www.anandsweets.in/collections/souvenir-gift-box",
  },
];

const CelebrationEssence = () => {
  return (
    <section className="bg-background py-20">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-heading text-4xl md:text-5xl font-bold text-foreground text-center mb-4"
        >
          The Essence Of Celebration
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-2xl md:text-3xl text-foreground/80 text-center mb-16"
        >
          Crafted to Perfection
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {giftBoxes.map((box, index) => (
            <motion.div 
              key={box.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-card rounded-lg shadow-lg overflow-hidden group transition-shadow duration-300 hover:shadow-2xl"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <Image
                  src={box.imageUrl}
                  alt={box.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-3 transition-colors group-hover:text-primary">
                  {box.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-6">
                  {box.description}
                </p>
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-105">
                  <Link href={box.link}>View Collection</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CelebrationEssence;