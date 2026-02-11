"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const navigationData = {
  "Shop All": {
    href: "/collections",
    submenu: [
      { name: "All Products", href: "/collections/all" },
      { name: "New Arrivals", href: "/collections/new-arrivals" },
      { name: "Best Sellers", href: "/collections/best-sellers" },
      { name: "Featured Products", href: "/collections/featured" }
    ]
  },
  "Sweets": {
    href: "/collections/sweets",
    submenu: [
      { name: "Traditional Sweets", href: "/collections/traditional-sweets" },
      { name: "Mysore Pak", href: "/collections/mysore-pak" },
      { name: "Kaju Katli", href: "/collections/kaju-katli" },
      { name: "Motichur Laddu", href: "/collections/motichur-laddu" },
      { name: "Rasgulla", href: "/collections/rasgulla" },
      { name: "Gulab Jamun", href: "/collections/gulab-jamun" },
      { name: "Baklava", href: "/collections/baklava" }
    ]
  },
  "Snacks": {
    href: "/collections/snacks",
    submenu: [
      { name: "South Indian Specials", href: "/collections/south-indian-snacks" },
      { name: "North Indian Specials", href: "/collections/north-indian-snacks" },
      { name: "Tea Time Snacks", href: "/collections/tea-time-snacks" },
      { name: "Indian Biscottis", href: "/collections/indian-biscotti" },
      { name: "Namkeens", href: "/collections/namkeens" },
      { name: "Mixture", href: "/collections/mixture" }
    ]
  },
  "Gifting": {
    href: "/collections/gifting",
    submenu: [
      { name: "Sweets Gift Boxes", href: "/collections/sweets-gifting" },
      { name: "Dry Fruits Gifting", href: "/collections/dry-fruits-gifting" },
      { name: "Corporate Gifting", href: "/collections/corporate-gifting" },
      { name: "Festival Specials", href: "/collections/festival-gifting" },
      { name: "Wedding Gifts", href: "/collections/wedding-gifts" },
      { name: "Souvenir Gift Boxes", href: "/collections/souvenir-gifts" }
    ]
  },
  "Dry Fruits": {
    href: "/collections/dry-fruits",
    submenu: [
      { name: "Premium Almonds", href: "/collections/almonds" },
      { name: "Cashews", href: "/collections/cashews" },
      { name: "Pistachios", href: "/collections/pistachios" },
      { name: "Dates", href: "/collections/dates" },
      { name: "Walnuts", href: "/collections/walnuts" },
      { name: "Mixed Dry Fruits", href: "/collections/mixed-dry-fruits" }
    ]
  },
  "Guilt Free": {
    href: "/collections/guilt-free",
    submenu: [
      { name: "Sugar Free Sweets", href: "/collections/sugar-free" },
      { name: "Jaggery Based", href: "/collections/jaggery-sweets" },
      { name: "Organic Products", href: "/collections/organic" },
      { name: "Vegan Options", href: "/collections/vegan" },
      { name: "Low Calorie", href: "/collections/low-calorie" }
    ]
  }
};

interface NavigationMenuProps {
  className?: string;
}

export default function NavigationMenu({ className = "" }: NavigationMenuProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className={`hidden lg:flex items-center space-x-8 ${className}`}>
      {Object.entries(navigationData).map(([title, data]) => (
        <div
          key={title}
          className="relative group"
          onMouseEnter={() => setActiveDropdown(title)}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <Link
            href={data.href}
            className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors duration-200 font-body font-medium py-2"
          >
            <span>{title}</span>
            {data.submenu && (
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                activeDropdown === title ? 'rotate-180' : ''
              }`} />
            )}
          </Link>

          {data.submenu && (
            <AnimatePresence>
              {activeDropdown === title && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-full left-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-lg z-50"
                >
                  <div className="py-2">
                    {data.submenu.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-150 font-body"
                        >
                          {item.name}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      ))}
    </nav>
  );
}
