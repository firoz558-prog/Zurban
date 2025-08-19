import { Button } from "@/components/ui/button";
import heroKidsImage from "@assets/generated_images/Kids_in_trendy_clothes_baa163ea.png";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-orange-500 to-blue-700 py-16 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroKidsImage})` }}
      ></div>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 via-orange-500/80 to-blue-700/80"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Fashion Fun for Little Ones! 🌟
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Discover colorful, comfortable, and cool clothing that kids love to wear
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Shop Now
          </Button>
          <Button 
            variant="outline" 
            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-orange-500 transition-colors bg-transparent"
          >
            View Collections
          </Button>
        </div>
      </div>
    </section>
  );
}
