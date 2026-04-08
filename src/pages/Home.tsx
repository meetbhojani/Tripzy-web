import Navbar from "@/components/Navbar";
import SearchForm from "@/components/SearchForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Clock, Ticket, Headphones } from "lucide-react";
import heroMain from "@/assets/hero-main.png";

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "100% secure payment and data protection"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round the clock customer assistance"
    },
    {
      icon: Ticket,
      title: "Easy Booking",
      description: "Book tickets in just a few clicks"
    },
    {
      icon: Headphones,
      title: "Best Prices",
      description: "Competitive fares and exclusive deals"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroMain})` }}
        />
        
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Your Journey Begins Here
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Book bus tickets across destinations with ease. Safe, reliable, and affordable travel awaits you.
            </p>
          </div>
          
          <SearchForm />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Tripzy?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the most convenient way to book your bus journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="hover-lift border-0 shadow-medium"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of happy travelers who book their bus tickets with Tripzy
          </p>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90"
          >
            Book Your Ticket Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 Tripzy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
