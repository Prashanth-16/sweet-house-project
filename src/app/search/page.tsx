"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Filter, Grid, List, Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

// Mock search results
const allProducts = [
  {
    id: 1,
    name: "Anand Mysore Pak",
    price: 450,
    originalPrice: 500,
    image: "https://www.anandsweets.in/cdn/shop/products/MysorePak_500x500.jpg?v=1676878925",
    category: "Traditional Sweets",
    rating: 4.8,
    reviews: 156,
    tags: ["mysore", "pak", "traditional", "ghee", "sweet"]
  },
  {
    id: 2,
    name: "Kaju Katli Premium",
    price: 800,
    originalPrice: 900,
    image: "https://www.anandsweets.in/cdn/shop/products/KajuKatli_500x500.jpg?v=1676878925",
    category: "Traditional Sweets",
    rating: 4.9,
    reviews: 203,
    tags: ["kaju", "katli", "cashew", "silver", "premium"]
  },
  {
    id: 3,
    name: "Motichur Laddu",
    price: 350,
    originalPrice: 400,
    image: "https://www.anandsweets.in/cdn/shop/products/MotichurLaddu_500x500.jpg?v=1676878925",
    category: "Traditional Sweets",
    rating: 4.7,
    reviews: 89,
    tags: ["motichur", "laddu", "festival", "traditional"]
  },
  {
    id: 4,
    name: "Badam Halwa",
    price: 600,
    originalPrice: 650,
    image: "https://www.anandsweets.in/cdn/shop/products/BadamHalwa_500x500.jpg?v=1676878925",
    category: "Traditional Sweets",
    rating: 4.6,
    reviews: 124,
    tags: ["badam", "halwa", "almond", "rich"]
  },
  {
    id: 5,
    name: "Mysore Pak Special",
    price: 520,
    originalPrice: 580,
    image: "https://www.anandsweets.in/cdn/shop/products/MysorePak_500x500.jpg?v=1676878925",
    category: "Traditional Sweets",
    rating: 4.8,
    reviews: 92,
    tags: ["mysore", "pak", "special", "premium"]
  }
];

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(query);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("relevance");
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  useEffect(() => {
    if (query) {
      const filtered = allProducts.filter(product => {
        const searchTerm = query.toLowerCase();
        return (
          product.name.toLowerCase().includes(searchTerm) ||
          product.category.toLowerCase().includes(searchTerm) ||
          product.tags.some(tag => tag.includes(searchTerm))
        );
      });
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(allProducts);
    }
  }, [query]);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground">Search Results</span>
        </nav>

        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            {query ? `Search Results for "${query}"` : 'Search Products'}
          </h1>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex gap-2 mb-4 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for sweets, snacks, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit">Search</Button>
          </form>

          {query && (
            <p className="text-muted-foreground">
              Found {sortedProducts.length} {sortedProducts.length === 1 ? 'result' : 'results'} for "{query}"
            </p>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center border border-border rounded-md">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Relevance</SelectItem>
              <SelectItem value="name">Name A-Z</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results */}
        {sortedProducts.length > 0 ? (
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
              : "grid-cols-1"
          }`}>
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group ${
                  viewMode === "list" ? "flex" : ""
                }`}
              >
                <div className={`relative ${viewMode === "list" ? "w-48 flex-shrink-0" : "aspect-square"}`}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                <div className="p-4 flex-1">
                  <div className="flex items-center space-x-1 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < Math.floor(product.rating)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>

                  <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    <Link href={`/products/${product.id}`}>
                      {product.name}
                    </Link>
                  </h3>

                  <p className="text-sm text-muted-foreground mb-3">{product.category}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-foreground">₹{product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>

                    <Button size="sm" className="flex items-center space-x-1">
                      <ShoppingCart className="h-4 w-4" />
                      <span>Add</span>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
              No results found
            </h3>
            <p className="text-muted-foreground mb-6">
              {query 
                ? `We couldn't find any products matching "${query}". Try different keywords or browse our categories.`
                : "Enter a search term to find products."
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/collections">Browse All Products</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/collections/sweets">Popular Sweets</Link>
              </Button>
            </div>
          </div>
        )}

        {/* Popular Searches */}
        {query && sortedProducts.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border">
            <h3 className="font-heading font-semibold text-foreground mb-4">Popular Searches</h3>
            <div className="flex flex-wrap gap-2">
              {["Mysore Pak", "Kaju Katli", "Motichur Laddu", "Badam Halwa", "Gulab Jamun"].map((term) => (
                <Link
                  key={term}
                  href={`/search?q=${encodeURIComponent(term)}`}
                  className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm hover:bg-accent/80 transition-colors"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
