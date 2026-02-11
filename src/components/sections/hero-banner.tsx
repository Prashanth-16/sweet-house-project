"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// --- START: Mock Shadcn/UI components ---
// In a real project, you would import these from '@//components/ui/...'

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      "bg-primary text-primary-foreground hover:bg-primary/90",
      "h-10 px-4 py-2",
      className
    )}
    {...props}
  />
));
Button.displayName = "Button";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

const Checkbox = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<"button"> & { checked?: boolean; onCheckedChange?: (checked: boolean) => void; }
>(({ className, checked, onCheckedChange, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    role="checkbox"
    aria-checked={checked}
    onClick={() => onCheckedChange?.(!checked)}
    className={cn(
      "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      checked && "bg-primary text-primary-foreground",
      className
    )}
    {...props}
  >
    {checked && (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    )}
  </button>
));
Checkbox.displayName = "Checkbox";


// --- END: Mock Shadcn/UI components ---

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52s-.67-.816-.916-.816-.522.05-.717.05-.422.05-.668.347c-.246.297-.966.966-.966 2.368s.992 2.755 1.141 2.953c.149.198 1.958 3.104 4.853 4.226.688.261 1.233.415 1.666.529.67.173 1.28.148 1.745-.098.51-.278 1.503-.916 1.714-1.817.211-.901.211-1.668.148-1.817-.062-.149-.246-.223-.52-.371zM12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20z" />
  </svg>
);


const NewsletterModal = ({ onClose }: { onClose: () => void }) => {
  const [whatsappConsent, setWhatsappConsent] = useState(true);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative bg-warm-cream rounded-lg shadow-lg w-full max-w-[380px] mx-auto z-10"
      >
        <Image
          src="https://www.anandsweets.in/cdn/shop/files/Corparate_Gifting.jpg?v=1758701994&width=500"
          alt="Premium Indian Sweets"
          width={380}
          height={250}
          className="w-full h-auto object-cover rounded-t-lg"
        />
        <div className="p-6 text-center">
          <h2 className="font-heading text-primary font-bold text-[22px] leading-[1.2]">We would like to send you updates & offers</h2>
          <p className="mt-2 text-foreground font-body text-base">Get 10% OFF on your first order</p>
          <form className="mt-5 space-y-4 text-left">
            <Input
              type="email"
              placeholder="Enter Email"
              className="bg-white placeholder:text-muted-foreground/70"
            />
            <div className="flex items-center bg-white rounded-md border border-input focus-within:ring-2 focus-within:ring-ring">
              <span className="pl-3 pr-2 text-sm text-foreground">🇮🇳 +91</span>
              <Input
                type="tel"
                placeholder="Enter Mobile"
                className="border-none w-full !ring-0 !ring-offset-0 focus-visible:ring-0 focus:ring-offset-0 placeholder:text-muted-foreground/70"
              />
            </div>
            <div className="flex items-center space-x-2 justify-center">
              <Checkbox id="whatsapp" checked={whatsappConsent} onCheckedChange={setWhatsappConsent} />
              <label htmlFor="whatsapp" className="text-xs text-foreground font-body flex items-center gap-1 cursor-pointer">
                Receive important information and updates on <WhatsAppIcon className="h-3 w-3 text-green-600" /> WhatsApp
              </label>
            </div>
            <Button type="submit" className="w-full !mt-5 font-body !font-semibold text-base py-5 h-auto">
              REGISTER NOW
            </Button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function HeroBanner() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('newsletterModalClosed')) {
        setIsModalOpen(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    sessionStorage.setItem('newsletterModalClosed', 'true');
  };

  return (
    <section className="relative w-full h-[85vh] md:h-[calc(100vh-80px)] max-h-[800px]">
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div className="md:hidden w-full h-full">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Generic_Mobile-3.png"
            alt="Premium Indian Sweets Gift Boxes"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="hidden md:block w-full h-full">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9fca8bee-53c9-4295-8029-a6033d14ab51-anandsweets-in/assets/images/Diwali_Generic_Banner-2.png"
            alt="Premium Indian Sweets Gift Boxes"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </motion.div>
      <AnimatePresence>
        {isModalOpen && <NewsletterModal onClose={handleCloseModal} />}
      </AnimatePresence>
    </section>
  );
}