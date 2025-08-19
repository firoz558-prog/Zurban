import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-kid-blue via-kid-purple to-kid-pink py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Fashion Fun for Little Ones! 🌟
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Discover colorful, comfortable, and cool clothing that kids love to wear
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button className="bg-white text-kid-blue px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Shop Now
          </Button>
          <Button 
            variant="outline" 
            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-kid-blue transition-colors bg-transparent"
          >
            View Collections
          </Button>
        </div>
      </div>
    </section>
  );
}
