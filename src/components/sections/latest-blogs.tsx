"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const blogs = [
  {
    title: "Corporate Gifting That Goes Beyond the Box",
    date: "September 12, 2025",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Untitled_design_12_1.png",
    link: "#",
  },
  {
    title: "Welcoming Bappa with Sweet Traditions, Ganpati Aagman",
    date: "August 21, 2025",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Untitled_design_11.png",
    link: "#",
  },
  {
    title: "For the love of Mango",
    date: "April 17, 2025",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Mango_1_3722c48b-f1be-4d83-ace0-7c3effebf927.png",
    link: "#",
  },
];

const LatestBlogs = () => {
  return (
    <section className="bg-background py-20">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-heading text-4xl md:text-5xl font-bold text-center text-foreground mb-12"
        >
          Latest Blogs
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.article
              key={blog.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-card rounded-lg shadow-lg overflow-hidden group transition-shadow duration-300 hover:shadow-2xl"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="font-body text-sm text-muted-foreground mb-3"
                >
                  {blog.date}
                </motion.p>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4 line-clamp-2 transition-colors group-hover:text-primary">
                  {blog.title}
                </h3>
                <Button asChild variant="link" className="p-0 h-auto text-primary hover:text-primary/80 transition-all">
                  <Link href={blog.link}>Read more →</Link>
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogs;