"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

const OurStory = () => {
  return (
    <section className="bg-background py-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
          >
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Our_Story_b0bf13d1-2e54-441f-b746-a283961772a9.png"
              alt="Our Story"
              fill
              className="object-cover transition-transform duration-700 hover:scale-110"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6"
            >
              Our Story
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4 font-body text-base text-muted-foreground leading-relaxed"
            >
              <p>
                At Anand, we blend tradition, innovation, and quality to create unforgettable experiences. 
                Our journey began with a simple vision: to bring the authentic taste of Royal India to every home.
              </p>
              <p>
                With over three decades of expertise in crafting heritage sweets, we have become a trusted name 
                in premium Indian confections. Every sweet, snack, and treat we create is a testament to our 
                commitment to authenticity and excellence.
              </p>
              <p>
                We source only the finest ingredients and employ traditional recipes passed down through generations, 
                ensuring that every bite delivers the pure, rich flavors that define Indian sweets. Our handmade 
                approach guarantees that each piece is crafted with love and attention to detail.
              </p>
              <p>
                From our family to yours, we invite you to experience the essence of celebration, 
                crafted to perfection.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;