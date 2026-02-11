"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

const contactInfo = [
  {
    icon: MapPin,
    title: "Head Office",
    details: [
      "Anand Sweets & Savouries Pvt. Ltd.",
      "123 MG Road, Bangalore - 560001",
      "Karnataka, India"
    ]
  },
  {
    icon: Phone,
    title: "Phone",
    details: [
      "+91 80 2234 5678",
      "+91 80 2234 5679",
      "Toll Free: 1800 123 4567"
    ]
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      "care@anandsweets.net",
      "orders@anandsweets.net",
      "corporate@anandsweets.net"
    ]
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: [
      "Monday to Saturday",
      "10:00 AM to 05:30 PM IST",
      "Closed on Sundays"
    ]
  }
];

const locations = [
  {
    city: "Bangalore",
    address: "123 MG Road, Bangalore - 560001",
    phone: "+91 80 2234 5678",
    isHeadOffice: true
  },
  {
    city: "Mumbai",
    address: "456 Linking Road, Bandra West, Mumbai - 400050",
    phone: "+91 22 2345 6789",
    isHeadOffice: false
  },
  {
    city: "Delhi",
    address: "789 Connaught Place, New Delhi - 110001",
    phone: "+91 11 3456 7890",
    isHeadOffice: false
  },
  {
    city: "Chennai",
    address: "321 T. Nagar, Chennai - 600017",
    phone: "+91 44 4567 8901",
    isHeadOffice: false
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6"
              >
                Get in Touch
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              >
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card p-6 rounded-lg border border-border text-center hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Inquiry Type
                      </label>
                      <Select onValueChange={(value) => handleSelectChange("inquiryType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="orders">Order Support</SelectItem>
                          <SelectItem value="corporate">Corporate Gifting</SelectItem>
                          <SelectItem value="franchise">Franchise Opportunity</SelectItem>
                          <SelectItem value="feedback">Feedback</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Subject *
                    </label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Brief subject of your message"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please describe your inquiry in detail..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full flex items-center justify-center space-x-2">
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </Button>
                </form>
              </motion.div>

              {/* Map & Additional Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
                    Visit Our Stores
                  </h3>
                  <div className="bg-background p-4 rounded-lg border border-border">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                      <MapPin className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground text-center">
                      Interactive map showing our store locations
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                    Our Locations
                  </h3>
                  <div className="space-y-4">
                    {locations.map((location, index) => (
                      <motion.div
                        key={location.city}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="bg-background p-4 rounded-lg border border-border"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-foreground flex items-center gap-2">
                              {location.city}
                              {location.isHeadOffice && (
                                <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                                  Head Office
                                </span>
                              )}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {location.address}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {location.phone}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-background p-6 rounded-lg border border-border">
                  <div className="flex items-center space-x-3 mb-4">
                    <MessageCircle className="h-6 w-6 text-primary" />
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                      Quick Support
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Need immediate assistance? Our customer support team is available to help you.
                  </p>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp Support
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Now: 1800 123 4567
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Find answers to common questions about our products and services.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  question: "What are your delivery timings?",
                  answer: "We deliver Monday to Saturday between 10 AM to 8 PM. Sunday deliveries are available in select areas."
                },
                {
                  question: "Do you offer same-day delivery?",
                  answer: "Yes, same-day delivery is available for orders placed before 2 PM in Bangalore. For other cities, please check with our customer support."
                },
                {
                  question: "What is your return policy?",
                  answer: "We offer a 100% satisfaction guarantee. If you're not happy with your order, please contact us within 24 hours of delivery."
                },
                {
                  question: "Do you cater to dietary restrictions?",
                  answer: "Yes, we have a range of sugar-free, vegan, and organic products. Please check our Guilt-Free collection or contact us for specific requirements."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card p-6 rounded-lg border border-border"
                >
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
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
