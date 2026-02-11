"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Heart, Share2, Minus, Plus, ShoppingCart, Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

// Mock product data
const product = {
  id: 1,
  name: "Anand Mysore Pak Premium",
  price: 450,
  originalPrice: 500,
  images: [
    "https://www.anandsweets.in/cdn/shop/products/MysorePak_500x500.jpg?v=1676878925",
    "https://www.anandsweets.in/cdn/shop/products/MysorePak_2_500x500.jpg?v=1676878925",
    "https://www.anandsweets.in/cdn/shop/products/MysorePak_3_500x500.jpg?v=1676878925"
  ],
  category: "Traditional Sweets",
  rating: 4.8,
  reviews: 156,
  description: "Our signature Mysore Pak is a traditional South Indian sweet made with pure ghee, gram flour, and sugar. Each piece melts in your mouth, delivering the authentic taste that has been loved for generations.",
  ingredients: "Gram flour (Besan), Pure Ghee, Sugar, Cardamom powder",
  weight: "500g",
  shelfLife: "15 days from manufacture",
  isNew: true,
  isBestSeller: false,
  inStock: true,
  features: [
    "Made with pure ghee",
    "No artificial preservatives",
    "Traditional recipe",
    "Handcrafted with love"
  ],
  nutritionalInfo: {
    energy: "520 kcal per 100g",
    protein: "8g",
    carbohydrates: "45g",
    fat: "32g",
    sugar: "40g"
  }
};

const relatedProducts = [
  {
    id: 2,
    name: "Kaju Katli Premium",
    price: 800,
    image: "https://www.anandsweets.in/cdn/shop/products/KajuKatli_500x500.jpg?v=1676878925",
    rating: 4.9
  },
  {
    id: 3,
    name: "Motichur Laddu",
    price: 350,
    image: "https://www.anandsweets.in/cdn/shop/products/MotichurLaddu_500x500.jpg?v=1676878925",
    rating: 4.7
  },
  {
    id: 4,
    name: "Badam Halwa",
    price: 600,
    image: "https://www.anandsweets.in/cdn/shop/products/BadamHalwa_500x500.jpg?v=1676878925",
    rating: 4.6
  }
];

export default function ProductPage({ params }: { params: { id: string } }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = () => {
    // Add to cart logic here
    console.log(`Added ${quantity} of product ${params.id} to cart`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-primary transition-colors">Collections</Link>
          <span>/</span>
          <Link href={`/collections/${product.category.toLowerCase().replace(' ', '-')}`} className="hover:text-primary transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square bg-card rounded-lg overflow-hidden"
            >
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.isNew && (
                <Badge className="absolute top-4 left-4 bg-green-500">New</Badge>
              )}
              {product.isBestSeller && (
                <Badge className="absolute top-4 right-4 bg-orange-500">Best Seller</Badge>
              )}
            </motion.div>

            <div className="flex space-x-2">
              {product.images.map((image, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-border'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                {product.name}
              </h1>

              <p className="text-muted-foreground mb-4">{product.category}</p>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-foreground">₹{product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-xl text-muted-foreground line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
                {product.originalPrice > product.price && (
                  <Badge variant="destructive">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </Badge>
                )}
              </div>
            </div>

            <p className="text-foreground leading-relaxed">{product.description}</p>

            <div className="space-y-4">
              <div>
                <span className="font-semibold text-foreground">Weight: </span>
                <span className="text-muted-foreground">{product.weight}</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {product.features.map((feature, index) => (
                  <Badge key={index} variant="secondary">{feature}</Badge>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="font-semibold text-foreground">Quantity:</span>
                <div className="flex items-center border border-border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button
                  size="lg"
                  className="flex-1 flex items-center space-x-2"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={isWishlisted ? 'text-red-500 border-red-500' : ''}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </Button>
                
                <Button variant="outline" size="lg">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="flex items-center space-x-2">
                <Truck className="h-5 w-5 text-primary" />
                <span className="text-sm text-foreground">Free shipping above ₹500</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm text-foreground">Quality guaranteed</span>
              </div>
              <div className="flex items-center space-x-2">
                <RotateCcw className="h-5 w-5 text-primary" />
                <span className="text-sm text-foreground">Easy returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-16">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <div className="bg-card p-6 rounded-lg">
              <h3 className="font-heading font-semibold text-foreground mb-4">Product Description</h3>
              <p className="text-foreground leading-relaxed mb-4">{product.description}</p>
              <div className="space-y-2">
                <p><strong>Weight:</strong> {product.weight}</p>
                <p><strong>Shelf Life:</strong> {product.shelfLife}</p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="ingredients" className="mt-6">
            <div className="bg-card p-6 rounded-lg">
              <h3 className="font-heading font-semibold text-foreground mb-4">Ingredients</h3>
              <p className="text-foreground">{product.ingredients}</p>
            </div>
          </TabsContent>
          
          <TabsContent value="nutrition" className="mt-6">
            <div className="bg-card p-6 rounded-lg">
              <h3 className="font-heading font-semibold text-foreground mb-4">Nutritional Information</h3>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(product.nutritionalInfo).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="capitalize text-muted-foreground">{key}:</span>
                    <span className="text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <section>
          <h2 className="text-2xl font-heading font-bold text-foreground mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct, index) => (
              <motion.div
                key={relatedProduct.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="relative aspect-square">
                  <Image
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center space-x-1 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < Math.floor(relatedProduct.rating)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    <Link href={`/products/${relatedProduct.id}`}>
                      {relatedProduct.name}
                    </Link>
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">₹{relatedProduct.price}</span>
                    <Button size="sm">Add to Cart</Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
