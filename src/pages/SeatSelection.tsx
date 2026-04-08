import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

const SeatSelection = () => {
  const { busId } = useParams();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  // Mock seat layout (40 seats: 10 rows x 4 seats)
  const totalSeats = 40;
  const seatsPerRow = 4;
  const bookedSeats = [3, 7, 12, 18, 25, 31]; // Mock booked seats

  const seatPrice = 899;

  const toggleSeat = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) return;

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const getSeatClass = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) {
      return "bg-muted cursor-not-allowed";
    }
    if (selectedSeats.includes(seatNumber)) {
      return "bg-primary text-primary-foreground";
    }
    return "bg-card border-2 border-border hover:border-primary cursor-pointer";
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat");
      return;
    }
    navigate("/booking-confirmation", { 
      state: { 
        seats: selectedSeats, 
        totalAmount: selectedSeats.length * seatPrice 
      } 
    });
  };

  const rows = Math.ceil(totalSeats / seatsPerRow);

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Layout */}
          <div className="lg:col-span-2">
            <Card className="animate-fade-in">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Select Your Seats</h2>
                
                {/* Legend */}
                <div className="flex gap-6 mb-6 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-card border-2 border-border" />
                    <span className="text-sm">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-primary" />
                    <span className="text-sm">Selected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-muted" />
                    <span className="text-sm">Booked</span>
                  </div>
                </div>

                <Separator className="mb-6" />

                {/* Driver Section */}
                <div className="mb-6 flex justify-end">
                  <div className="bg-muted rounded-lg px-4 py-2 text-sm font-medium">
                    Driver
                  </div>
                </div>

                {/* Seat Grid */}
                <div className="space-y-3">
                  {Array.from({ length: rows }).map((_, rowIndex) => (
                    <div key={rowIndex} className="flex gap-3 justify-center">
                      {/* Left side seats */}
                      {Array.from({ length: 2 }).map((_, seatIndex) => {
                        const seatNumber = rowIndex * seatsPerRow + seatIndex + 1;
                        return (
                          <button
                            key={seatNumber}
                            onClick={() => toggleSeat(seatNumber)}
                            className={`h-12 w-12 rounded text-sm font-medium transition-smooth ${getSeatClass(seatNumber)}`}
                            disabled={bookedSeats.includes(seatNumber)}
                          >
                            {seatNumber}
                          </button>
                        );
                      })}

                      {/* Aisle */}
                      <div className="w-8" />

                      {/* Right side seats */}
                      {Array.from({ length: 2 }).map((_, seatIndex) => {
                        const seatNumber = rowIndex * seatsPerRow + seatIndex + 3;
                        return (
                          <button
                            key={seatNumber}
                            onClick={() => toggleSeat(seatNumber)}
                            className={`h-12 w-12 rounded text-sm font-medium transition-smooth ${getSeatClass(seatNumber)}`}
                            disabled={bookedSeats.includes(seatNumber)}
                          >
                            {seatNumber}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 animate-scale-in">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Selected Seats</p>
                    <p className="font-semibold">
                      {selectedSeats.length > 0 
                        ? selectedSeats.sort((a, b) => a - b).join(", ")
                        : "No seats selected"}
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Seat Price</span>
                      <span className="text-sm">₹{seatPrice}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Number of Seats</span>
                      <span className="text-sm">×{selectedSeats.length}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total Amount</span>
                    <span className="text-2xl font-bold text-primary">
                      ₹{selectedSeats.length * seatPrice}
                    </span>
                  </div>

                  <Button 
                    onClick={handleProceed}
                    className="w-full bg-gradient-to-r from-secondary to-secondary/90 hover:from-secondary/90 hover:to-secondary"
                    size="lg"
                    disabled={selectedSeats.length === 0}
                  >
                    Proceed to Book
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
