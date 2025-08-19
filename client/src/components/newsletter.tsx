import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <section className="bg-gradient-to-r from-kid-pink via-kid-purple to-kid-blue py-16">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Stay in Style! 📧
        </h3>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Get the latest kids fashion trends and exclusive deals delivered to your inbox
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-full border-0 focus:ring-4 focus:ring-white/30 text-gray-800"
            required
          />
          <Button
            type="submit"
            className="bg-white text-kid-purple px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            disabled={isSubscribed}
          >
            {isSubscribed ? "Subscribed!" : "Subscribe"}
          </Button>
        </form>
      </div>
    </section>
  );
}
