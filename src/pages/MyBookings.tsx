import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Ticket } from "lucide-react";

const MyBookings = () => {
  // Mock booking data
  const bookings = [
    {
      id: "TRZ001234",
      busName: "Luxury Express",
      from: "Mumbai",
      to: "Pune",
      date: "25 Oct 2025",
      seats: "12, 13",
      status: "confirmed",
      amount: 1798
    },
    {
      id: "TRZ001189",
      busName: "Royal Travels",
      from: "Delhi",
      to: "Jaipur",
      date: "20 Oct 2025",
      seats: "8",
      status: "completed",
      amount: 749
    }
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground">View and manage your bus bookings</p>
        </div>

        <div className="space-y-4">
          {bookings.map((booking, index) => (
            <Card 
              key={booking.id}
              className="hover-lift animate-slide-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-semibold">{booking.busName}</h3>
                      <Badge variant={booking.status === "confirmed" ? "default" : "secondary"}>
                        {booking.status}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{booking.from} → {booking.to}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{booking.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-sm">
                      <Ticket className="h-4 w-4" />
                      <span>Seats: {booking.seats}</span>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Booking ID: {booking.id}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between items-end">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Total Paid</p>
                      <p className="text-2xl font-bold text-primary">₹{booking.amount}</p>
                    </div>
                    <Button variant="outline">View Details</Button>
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

export default MyBookings;
