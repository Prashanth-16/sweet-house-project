"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function AgeVerificationModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasVerified = localStorage.getItem('ageVerified');
    if (!hasVerified) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleVerify = (isOfAge: boolean) => {
    if (isOfAge) {
      localStorage.setItem('ageVerified', 'true');
      setIsOpen(false);
    } else {
      // Redirect to a different page or show a message
      window.location.href = 'https://www.google.com';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative bg-card border border-border rounded-lg shadow-2xl w-full max-w-md mx-auto z-10 p-8 text-center"
          >
            <div className="mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍬</span>
              </div>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
                Age Verification Required
              </h2>
              <p className="text-muted-foreground">
                Our premium sweets contain ingredients that may not be suitable for children under 18. 
                Please confirm your age to continue.
              </p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={() => handleVerify(true)}
                className="w-full"
                size="lg"
              >
                I am 18 or older
              </Button>
              
              <Button
                onClick={() => handleVerify(false)}
                variant="outline"
                className="w-full"
                size="lg"
              >
                I am under 18
              </Button>
            </div>

            <p className="text-xs text-muted-foreground mt-4">
              By clicking "I am 18 or older", you confirm that you meet the age requirement.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
