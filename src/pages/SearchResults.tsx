import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Star, Bus } from "lucide-react";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const date = searchParams.get("date") || "";

  // Mock bus data
  const buses = [
    {
      id: 1,
      name: "Luxury Express",
      type: "AC Sleeper",
      departure: "10:00 PM",
      arrival: "06:00 AM",
      duration: "8h",
      price: 899,
      rating: 4.5,
      seatsAvailable: 12
    },
    {
      id: 2,
      name: "Royal Travels",
      type: "AC Seater",
      departure: "11:30 PM",
      arrival: "07:30 AM",
      duration: "8h",
      price: 749,
      rating: 4.3,
      seatsAvailable: 8
    },
    {
      id: 3,
      name: "Comfort Rides",
      type: "AC Sleeper",
      departure: "09:00 PM",
      arrival: "05:30 AM",
      duration: "8h 30m",
      price: 999,
      rating: 4.7,
      seatsAvailable: 15
    },
    {
      id: 4,
      name: "Swift Journey",
      type: "Non-AC Seater",
      departure: "08:00 PM",
      arrival: "04:30 AM",
      duration: "8h 30m",
      price: 599,
      rating: 4.0,
      seatsAvailable: 20
    }
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Search Summary */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Available Buses</h1>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{from}</span>
            <span>→</span>
            <span>{to}</span>
            <span>•</span>
            <span>{date}</span>
          </div>
        </div>

        {/* Bus List */}
        <div className="space-y-4">
          {buses.map((bus, index) => (
            <Card 
              key={bus.id} 
              className="hover-lift animate-slide-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Bus Info */}
                  <div className="md:col-span-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Bus className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{bus.name}</h3>
                        <Badge variant="secondary" className="mt-1">
                          {bus.type}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Timing */}
                  <div className="md:col-span-3">
                    <div className="flex items-center gap-2">
                      <div className="text-center">
                        <p className="text-xl font-semibold">{bus.departure}</p>
                        <p className="text-sm text-muted-foreground">{from}</p>
                      </div>
                      <div className="flex-1 flex flex-col items-center">
                        <Clock className="h-4 w-4 text-muted-foreground mb-1" />
                        <p className="text-sm text-muted-foreground">{bus.duration}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-semibold">{bus.arrival}</p>
                        <p className="text-sm text-muted-foreground">{to}</p>
                      </div>
                    </div>
                  </div>

                  {/* Rating & Seats */}
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="font-semibold">{bus.rating}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {bus.seatsAvailable} seats left
                    </p>
                  </div>

                  {/* Price & Action */}
                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Starting from</p>
                      <p className="text-2xl font-bold text-primary">₹{bus.price}</p>
                    </div>
                    <Button 
                      onClick={() => navigate(`/select-seat/${bus.id}`)}
                      className="bg-gradient-to-r from-secondary to-secondary/90 hover:from-secondary/90 hover:to-secondary"
                    >
                      Select Seats
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
