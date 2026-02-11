// Logo from uploaded images (first image)
export const logoImage = "/images/logo/balaji-logo.png";

// Product images from uploaded files (existing + new ones)
export const productImages = [
  "/images/products/product1.jpg",
  "/images/products/product2.jpg",
  "/images/products/product3.jpg",
  "/images/products/product4.jpg",
  "/images/products/product5.jpg",
  "/images/products/product6.jpg",
  "/images/products/product7.jpg",
  "/images/products/product8.jpg",
  "/images/products/product9.jpg"
];

// Featured products data
export const featuredProducts = [
  {
    id: 1,
    name: "Premium Mysore Pak",
    price: 450,
    originalPrice: 500,
    image: productImages[0],
    category: "Traditional Sweets",
    rating: 4.9,
    isNew: true,
    description: "Authentic Mysore Pak made with pure ghee and premium ingredients"
  },
  {
    id: 2,
    name: "Kaju Katli Special",
    price: 800,
    originalPrice: 900,
    image: productImages[1],
    category: "Traditional Sweets",
    rating: 4.8,
    isBestSeller: true,
    description: "Premium cashew-based sweet with silver leaf topping"
  },
  {
    id: 3,
    name: "Motichur Laddu",
    price: 350,
    originalPrice: 400,
    image: productImages[2],
    category: "Festival Specials",
    rating: 4.7,
    description: "Traditional pearl-shaped laddus made with pure ghee"
  },
  {
    id: 4,
    name: "Badam Halwa",
    price: 600,
    originalPrice: 650,
    image: productImages[3],
    category: "Rich Halwas",
    rating: 4.6,
    description: "Rich and creamy almond halwa with traditional spices"
  },
  {
    id: 5,
    name: "Gulab Jamun",
    price: 280,
    originalPrice: 320,
    image: productImages[4],
    category: "Classic Sweets",
    rating: 4.8,
    description: "Soft and juicy milk-based dumplings in rose-flavored sugar syrup"
  }
];

// Brand information
export const brandInfo = {
  name: "Balaji Jodhpur Sweet House",
  tagline: "Since 1960",
  description: "Authentic Rajasthani sweets and savouries crafted with traditional recipes",
  phone: "+91 80 2234 5678",
  location: "Jodhpur, Rajasthan",
  established: "1960"
};
