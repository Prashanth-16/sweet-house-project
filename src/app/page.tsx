import HeroSection from "@/components/sections/modern-hero";
import FeaturedProducts from "@/components/sections/featured-products";
import AboutSection from "@/components/sections/modern-about";
import ProductCategories from "@/components/sections/product-categories";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <ProductCategories />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}