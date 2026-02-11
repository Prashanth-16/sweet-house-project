"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, ShoppingCart } from "lucide-react";

const navigationItems = [
  { name: "Shop All", href: "/" },
  { name: "Sweets", href: "/sweets" },
  { name: "Namkeen", href: "/namkeen" },
  { name: "Dry Fruits", href: "/dry-fruits" },
  { name: "Gifting", href: "/gifting" },
];

export default function Header() {
  return (
    <header className="w-full">

      {/* TOP MAROON BAR */}
      <div className="bg-white border-b border-gray-200">

        <div className="flex items-center justify-between px-6 h-20 relative">

          {/* Left Menu Icon */}
          <button>
            <Menu className="h-7 w-7 text-black" />
          </button>

          {/* Center Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt="Logo"
                width={140}
                height={60}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-6">
            <Search className="h-6 w-6 cursor-pointer" />
            <div className="relative">
              <ShoppingCart className="h-6 w-6 cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-white text-black text-xs w-5 h-5 flex items-center justify-center rounded-full">
                0
              </span>
            </div>
          </div>
        </div>
      </div>

{/* RED CATEGORY NAVIGATION */}
<div className="bg-red-600 text-white">
  <div className="flex items-center justify-center space-x-12 h-14 text-sm font-medium">

    {navigationItems.map((item) => (
      <Link
        key={item.name}
        href={item.href}
        className="hover:text-yellow-400 transition duration-200"
      >
        {item.name.toUpperCase()}
      </Link>
    ))}

  </div>
</div>


    </header>
  );
}
