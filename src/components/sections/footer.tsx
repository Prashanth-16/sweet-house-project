"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Linkedin, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const ourRangeLinks = [
    { name: 'Sweets', href: '#' },
    { name: 'Dry Fruits', href: '#' },
    { name: 'Gifting', href: '#' },
    { name: 'Indian Bakery', href: '#' },
    { name: 'Indian Biscottis', href: '#' },
    { name: 'Savouries', href: '#' },
  ];

  const aboutUsLinks = [
    { name: 'Company', href: '#' },
    { name: 'Our Brands', href: '#' },
    { name: 'Global Footprint', href: '#' },
    { name: 'Contact Us', href: '#' },
    { name: 'Login', href: '#' },
    { name: 'Track Your Order', href: '#' },
  ];

  const legalLinks = [
    { name: 'Terms & Conditions', href: '#' },
    { name: 'Shipping Policy', href: '#' },
    { name: 'Return And Exchange Policy', href: '#' },
    { name: 'Privacy Policy', href: '#' },
  ];

  return (
    <footer className="relative bg-warm-cream text-deep-navy font-body">
      {/* Decorative top border placeholder */}
      <div
        className="h-[32px] bg-repeat-x bg-center"
        aria-hidden="true"
      />

      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/footer_bird.png"
          alt=""
          width={100}
          height={100}
          className="absolute hidden lg:block right-[10%] -top-4 z-10"
          aria-hidden="true"
        />
      </motion.div>

      <div className="container mx-auto px-4 pt-10 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-y-10 gap-x-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <Link href="/" className="mb-6 block">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/logo-21.svg"
                alt="Anand Sweets & Savouries"
                width={140}
                height={40}
                className="transition-transform hover:scale-105"
              />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <h3 className="font-heading text-lg font-semibold mb-4">Our Range</h3>
            <ul className="space-y-3">
              {ourRangeLinks.map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * index }}
                  whileHover={{ x: 5 }}
                >
                  <a href={link.href} className="text-sm hover:text-brand-gold transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <h3 className="font-heading text-lg font-semibold mb-4">About Us</h3>
            <ul className="space-y-3">
              {aboutUsLinks.map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * index }}
                  whileHover={{ x: 5 }}
                >
                  <a href={link.href} className="text-sm hover:text-brand-gold transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <h3 className="font-heading text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * index }}
                  whileHover={{ x: 5 }}
                >
                  <a href={link.href} className="text-sm hover:text-brand-gold transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="sm:col-span-2 lg:col-span-2"
          >
            <h3 className="font-heading text-lg font-semibold mb-4">We'd Be Happy To Assist You!</h3>
            <form className="flex mb-6">
              <Input
                type="email"
                placeholder="Enter email address"
                className="bg-white rounded-r-none border-gray-300 focus:ring-brand-gold text-sm h-11 flex-grow transition-all hover:shadow-md"
                aria-label="Email address for newsletter"
              />
              <Button type="submit" className="bg-brand-gold hover:bg-brand-gold/90 text-white rounded-l-none px-4 h-11 shrink-0 transition-all hover:scale-105">
                Subscribe
              </Button>
            </form>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold mb-1">Timing :</p>
                <p>Monday To Saturday</p>
                <p>10:00 AM to 05:30 PM IST</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Email :</p>
                <a href="mailto:care@anandsweets.net" className="hover:text-brand-gold transition-colors break-all">
                  care@anandsweets.net
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pt-10 mt-10 border-t border-deep-navy/10 grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-lg font-semibold mb-4">Payment Methods</h3>
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/svgs/footer-payment-method-22.svg"
              alt="Payment Methods"
              width={300}
              height={26}
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:justify-self-end w-full md:w-auto"
          >
            <h3 className="font-heading text-lg font-semibold mb-4">Follow Us On</h3>
            <div className="flex space-x-4 text-deep-navy">
              <motion.a 
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://www.facebook.com/anandsweetsindia" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Facebook" 
                className="hover:text-brand-gold transition-colors"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://www.instagram.com/anandsweetsindia/" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram" 
                className="hover:text-brand-gold transition-colors"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://in.linkedin.com/company/anandsweetsindia" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LinkedIn" 
                className="hover:text-brand-gold transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://api.whatsapp.com/send/?phone=916360758651" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="WhatsApp" 
                className="hover:text-brand-gold transition-colors"
              >
                <MessageSquare size={20} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-4 border-t-2 border-dashed border-deep-navy/10"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left text-xs text-soft-gray space-y-2 md:space-y-0">
            <p>© 2025 Copyright. Anand Sweets & Savouries LLP. All Rights Reserved</p>
            <p>
              Site By{' '}
              <a href="https://abox.agency/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                aBox Agency
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;