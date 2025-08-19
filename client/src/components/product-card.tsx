import { useState } from "react";
import { Heart } from "lucide-react";
import { type Product } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "boys":
        return "kid-blue";
      case "girls":
        return "kid-pink";
      case "babies":
        return "kid-green";
      case "toddlers":
        return "kid-yellow";
      default:
        return "kid-blue";
    }
  };

  const getBadgeText = () => {
    if (product.isNew) return "New";
    if (product.isSale) return "Sale";
    if (product.isBestseller) return "Bestseller";
    return null;
  };

  const getBadgeColor = () => {
    if (product.isNew) return "bg-kid-blue text-white";
    if (product.isSale) return "bg-kid-green text-white";
    if (product.isBestseller) return "bg-kid-yellow text-gray-800";
    return "bg-kid-blue text-white";
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      setIsAdding(false);
    }, 1500);
  };

  const categoryColor = getCategoryColor(product.category);

  return (
    <div className="product-card group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {getBadgeText() && (
          <div className="absolute top-3 left-3">
            <span className={`${getBadgeColor()} px-2 py-1 rounded-full text-xs font-medium`}>
              {getBadgeText()}
            </span>
          </div>
        )}
        
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="sm"
            variant="ghost"
            className="bg-white p-2 rounded-full shadow-lg hover:bg-kid-pink hover:text-white transition-colors"
            onClick={() => setIsLiked(!isLiked)}
          >
            <Heart 
              size={16} 
              className={isLiked ? "fill-current text-kid-pink" : ""} 
            />
          </Button>
        </div>
      </div>
      
      <div className="p-4">
        <h4 className="font-semibold text-gray-800 mb-2">{product.name}</h4>
        <p className="text-gray-600 text-sm mb-2 capitalize">
          {product.category} • {product.ageRange}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className={`text-lg font-bold text-${categoryColor}`}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          
          <Button
            size="sm"
            className={`bg-${categoryColor} text-white px-3 py-1 rounded-full text-sm font-medium hover:opacity-80 transition-colors ${
              categoryColor === "kid-yellow" ? "text-gray-800" : ""
            }`}
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? "Added!" : "Add"}
          </Button>
        </div>
      </div>
    </div>
  );
}
