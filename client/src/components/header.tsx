import { useState } from "react";
import { Search, ShoppingCart, Menu, Baby } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [cartCount] = useState(3);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-kid-pink to-kid-purple rounded-full flex items-center justify-center">
              <Baby className="text-white" size={20} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Z-Urban Fashions</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-kid-blue font-medium transition-colors">Home</a>
            <a href="#" className="text-gray-700 hover:text-kid-pink font-medium transition-colors">Boys</a>
            <a href="#" className="text-gray-700 hover:text-kid-purple font-medium transition-colors">Girls</a>
            <a href="#" className="text-gray-700 hover:text-kid-green font-medium transition-colors">Babies</a>
            <a href="#" className="text-gray-700 hover:text-kid-yellow font-medium transition-colors">Sale</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="p-2 text-gray-600 hover:text-kid-blue">
              <Search size={20} />
            </Button>
            <Button variant="ghost" size="sm" className="p-2 text-gray-600 hover:text-kid-pink relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-kid-pink text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden p-2 text-gray-600">
              <Menu size={20} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
