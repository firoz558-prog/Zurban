import Header from "@/components/header";
import Hero from "@/components/hero";
import ProductGrid from "@/components/product-grid";
import Newsletter from "@/components/newsletter";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 font-kid-friendly">
      <Header />
      <Hero />
      <ProductGrid />
      <Newsletter />
      <Footer />
    </div>
  );
}
