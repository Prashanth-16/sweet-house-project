"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

const featuresData = [
  {
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/Loved_By_India-2.svg",
    title: "Loved By India",
    description: "Loved by 5 lakh+ customers",
  },
  {
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/Hand_made_Icon_6ff6bffb-fab7-4bb7-9c15-f1e9115bdf78-3.svg",
    title: "Handmade",
    description: "Every piece is made with love",
  },
  {
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/Ships_In_1-2_Days-4.svg",
    title: "Ships In 5-7 Days",
    description: "Write to us to expedite your order",
  },
  {
    iconSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/No_Preservatives-5.svg",
    title: "No Preservatives",
    description: "Pure taste, naturally fresh",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-burgundy-red py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature, index) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center text-white"
            >
              <motion.div 
                className="flex justify-center mb-4"
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5, type: "tween" }}
              >
                <Image
                  src={feature.iconSrc}
                  alt={feature.title}
                  width={60}
                  height={60}
                  className="w-16 h-16 object-contain"
                />
              </motion.div>
              <h3 className="font-heading text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="font-body text-sm text-white/90">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}