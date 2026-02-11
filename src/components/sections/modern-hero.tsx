"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const images = [
  "/images/laddu1.jpg",
  "/images/laddu2.jpg",
  "/images/laddu3.jpg",
  "/images/laddu4.jpg",
  "/images/laddu5.jpg",
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000); // change slide every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[80vh] w-full overflow-hidden">

      {/* Background Slider */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-16">
        <div className="max-w-2xl text-white">

          <h1 className="text-5xl md:text-6xl font-serif leading-tight mb-6">
            Have You Experienced <br />
            India’s <span className="italic">Favourite Laddu</span> Yet?
          </h1>

          <p className="text-lg tracking-wide mb-8 text-gray-200">
            EXPERIENCE MELT-IN-YOUR-MOUTH PERFECTION WITH OUR
            ARTISANAL MOTICHOOR LADDU.
          </p>

          <Link
            href="/shop"
            className="inline-block bg-white text-black px-8 py-3 text-sm font-semibold tracking-wider hover:bg-red-600 hover:text-white transition duration-300"
          >
            SHOP NOW
          </Link>
        </div>
      </div>

      {/* Bottom Cut Design */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,224L80,192C160,160,320,96,480,96C640,96,800,160,960,186.7C1120,213,1280,203,1360,197.3L1440,192L1440,320L0,320Z"
          ></path>
        </svg>
      </div>

    </section>
  );
}
