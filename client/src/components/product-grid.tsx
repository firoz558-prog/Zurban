import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Product } from "@shared/schema";
import ProductCard from "./product-card";
import { Button } from "@/components/ui/button";

type FilterCategory = "all" | "boys" | "girls" | "babies" | "toddlers";

export default function ProductGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = products.filter(product => 
    activeFilter === "all" || product.category === activeFilter
  );

  const getFilterButtonClasses = (filter: FilterCategory) => {
    const baseClasses = "px-6 py-2 rounded-full font-medium transition-all hover:shadow-lg";
    
    if (activeFilter === filter) {
      switch (filter) {
        case "all":
        case "boys":
          return `${baseClasses} bg-kid-blue text-white`;
        case "girls":
          return `${baseClasses} bg-kid-pink text-white`;
        case "babies":
          return `${baseClasses} bg-kid-green text-white`;
        case "toddlers":
          return `${baseClasses} bg-kid-yellow text-gray-800`;
        default:
          return `${baseClasses} bg-kid-blue text-white`;
      }
    }
    
    return `${baseClasses} bg-gray-100 text-gray-700 hover:bg-kid-blue hover:text-white`;
  };

  const getFilterHoverClasses = (filter: FilterCategory) => {
    switch (filter) {
      case "boys":
        return "hover:bg-kid-blue hover:text-white";
      case "girls":
        return "hover:bg-kid-pink hover:text-white";
      case "babies":
        return "hover:bg-kid-green hover:text-white";
      case "toddlers":
        return "hover:bg-kid-yellow hover:text-gray-800";
      default:
        return "hover:bg-kid-blue hover:text-white";
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
              <div className="h-48 md:h-56 bg-gray-200"></div>
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Category Filter */}
      <section className="bg-white py-6 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => setActiveFilter("all")}
              className={getFilterButtonClasses("all")}
              variant="ghost"
            >
              All Items
            </Button>
            <Button
              onClick={() => setActiveFilter("boys")}
              className={`${getFilterButtonClasses("boys")} ${activeFilter !== "boys" ? getFilterHoverClasses("boys") : ""}`}
              variant="ghost"
            >
              Boys
            </Button>
            <Button
              onClick={() => setActiveFilter("girls")}
              className={`${getFilterButtonClasses("girls")} ${activeFilter !== "girls" ? getFilterHoverClasses("girls") : ""}`}
              variant="ghost"
            >
              Girls
            </Button>
            <Button
              onClick={() => setActiveFilter("babies")}
              className={`${getFilterButtonClasses("babies")} ${activeFilter !== "babies" ? getFilterHoverClasses("babies") : ""}`}
              variant="ghost"
            >
              Babies
            </Button>
            <Button
              onClick={() => setActiveFilter("toddlers")}
              className={`${getFilterButtonClasses("toddlers")} ${activeFilter !== "toddlers" ? getFilterHoverClasses("toddlers") : ""}`}
              variant="ghost"
            >
              Toddlers
            </Button>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Trending Now</h3>
          <p className="text-gray-600 text-lg">The latest styles kids are loving</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}

        {/* Load More Section */}
        <div className="text-center mt-12">
          <Button className="bg-gradient-to-r from-kid-blue to-kid-purple text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all transform hover:scale-105">
            Load More Styles
          </Button>
        </div>
      </main>
    </>
  );
}
