import { Baby } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterest } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-kid-pink to-kid-purple rounded-full flex items-center justify-center">
                <Baby className="text-white" size={16} />
              </div>
              <h4 className="text-xl font-bold">Z-Urban Fashions</h4>
            </div>
            <p className="text-gray-300 text-sm">
              Making fashion fun for little ones with colorful, comfortable, and cool clothing.
            </p>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">Shop</h5>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-kid-blue transition-colors">Boys Clothing</a></li>
              <li><a href="#" className="hover:text-kid-pink transition-colors">Girls Clothing</a></li>
              <li><a href="#" className="hover:text-kid-green transition-colors">Baby Clothes</a></li>
              <li><a href="#" className="hover:text-kid-yellow transition-colors">Sale Items</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">Help</h5>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-kid-blue transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-kid-pink transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-kid-green transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-kid-yellow transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">Follow Us</h5>
            <div className="flex space-x-4">
              <a href="#" className="bg-kid-blue p-2 rounded-full hover:bg-blue-600 transition-colors">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="bg-kid-pink p-2 rounded-full hover:bg-pink-600 transition-colors">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="bg-kid-purple p-2 rounded-full hover:bg-purple-600 transition-colors">
                <FaTwitter size={14} />
              </a>
              <a href="#" className="bg-kid-green p-2 rounded-full hover:bg-green-600 transition-colors">
                <FaPinterest size={14} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Z-Urban Fashions. All rights reserved. Made with ❤️ for little fashionistas.
          </p>
        </div>
      </div>
    </footer>
  );
}
