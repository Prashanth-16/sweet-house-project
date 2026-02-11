"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Users, Globe, Heart, Clock, Shield } from "lucide-react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

const milestones = [
  { year: "1960", title: "Founded", description: "Started as a small sweet shop in Bangalore" },
  { year: "1980", title: "Expansion", description: "Opened multiple outlets across Karnataka" },
  { year: "2000", title: "Modernization", description: "Introduced modern manufacturing processes" },
  { year: "2010", title: "Online Presence", description: "Launched e-commerce platform" },
  { year: "2020", title: "Pan India", description: "Expanded delivery across India" },
  { year: "2024", title: "International", description: "Started international shipping" }
];

const values = [
  {
    icon: Heart,
    title: "Quality First",
    description: "We never compromise on the quality of our ingredients and preparation methods."
  },
  {
    icon: Clock,
    title: "Traditional Recipes",
    description: "Our recipes have been passed down through generations, preserving authentic flavors."
  },
  {
    icon: Shield,
    title: "Food Safety",
    description: "We maintain the highest standards of hygiene and food safety in all our processes."
  },
  {
    icon: Users,
    title: "Customer Satisfaction",
    description: "Our customers' happiness is our primary goal and driving force."
  }
];

const stats = [
  { number: "60+", label: "Years of Excellence" },
  { number: "5L+", label: "Happy Customers" },
  { number: "50+", label: "Outlet Locations" },
  { number: "100+", label: "Product Varieties" }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
                  Our Sweet Journey Since 1960
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  For over six decades, Anand Sweets & Savouries has been crafting authentic Indian sweets 
                  and snacks with love, tradition, and an unwavering commitment to quality. From our humble 
                  beginnings in Bangalore to becoming one of South India's most trusted sweet brands, 
                  our journey has been sweetened by the smiles of millions of customers.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/collections" className="inline-block">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Shop Our Products
                    </motion.button>
                  </Link>
                  <Link href="/contact" className="inline-block">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="border border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
                    >
                      Contact Us
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <Image
                  src="https://www.anandsweets.in/cdn/shop/files/about-hero.jpg?v=1676878925&width=600"
                  alt="Anand Sweets Heritage"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6"
              >
                Our Story
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                What started as a small sweet shop in the heart of Bangalore has grown into a beloved 
                brand that brings joy to families across India and beyond. Our founder's vision was 
                simple: to create sweets that taste like they're made at home, with pure ingredients 
                and traditional methods.
              </motion.p>
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className={`flex items-center ${
                      index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                    }`}
                  >
                    <div className="w-1/2 pr-8 text-right">
                      {index % 2 === 0 && (
                        <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
                          <div className="text-2xl font-bold text-primary mb-2">
                            {milestone.year}
                          </div>
                          <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                            {milestone.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {milestone.description}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="relative z-10">
                      <div className="w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                    </div>
                    
                    <div className="w-1/2 pl-8">
                      {index % 2 === 1 && (
                        <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
                          <div className="text-2xl font-bold text-primary mb-2">
                            {milestone.year}
                          </div>
                          <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                            {milestone.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {milestone.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6"
              >
                Our Values
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              >
                These core values guide everything we do, from sourcing ingredients to serving customers.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-background rounded-lg border border-border hover:shadow-md transition-shadow"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Awards Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6"
              >
                Recognition & Awards
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Best Sweet Brand",
                  year: "2023",
                  organization: "Karnataka Food Awards"
                },
                {
                  title: "Quality Excellence",
                  year: "2022",
                  organization: "Indian Food Safety Authority"
                },
                {
                  title: "Customer Choice Award",
                  year: "2021",
                  organization: "South India Business Awards"
                }
              ].map((award, index) => (
                <motion.div
                  key={award.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="text-center p-6 bg-card rounded-lg border border-border"
                >
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    {award.title}
                  </h3>
                  <p className="text-muted-foreground mb-1">{award.year}</p>
                  <p className="text-sm text-muted-foreground">{award.organization}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
