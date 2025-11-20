"use client";

import { useState } from "react";
import { Calendar, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";

interface BookingCardProps {
  pricePerNight?: number;
  rating?: number;
  reviewCount?: number;
  maxGuests?: number;
}

export default function BookingCard({ 
  pricePerNight = 150,
  rating = 4.95,
  reviewCount = 128,
  maxGuests = 6
}: BookingCardProps) {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(1);
  const [guestsOpen, setGuestsOpen] = useState(false);

  const nights = checkIn && checkOut 
    ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const subtotal = nights * pricePerNight;
  const cleaningFee = 50;
  const serviceFee = subtotal * 0.14;
  const total = subtotal + cleaningFee + serviceFee;

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }
    alert(`Reservation request submitted!\nGuests: ${guests}\nTotal: $${total.toFixed(2)}`);
  };

  return (
    <Card className="sticky top-24 shadow-xl border-border">
      <CardContent className="p-6">
        {/* Price and Rating */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-2xl font-semibold">${pricePerNight}</span>
            <span className="text-muted-foreground"> / night</span>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold">{rating}</span>
            <span className="text-muted-foreground">({reviewCount} reviews)</span>
          </div>
        </div>

        {/* Date Pickers */}
        <div className="grid grid-cols-2 gap-0 border rounded-lg overflow-hidden mb-4">
          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant="ghost" 
                className="h-14 rounded-none border-r justify-start px-3 hover:bg-accent"
              >
                <div className="text-left">
                  <div className="text-xs font-semibold uppercase">Check-in</div>
                  <div className="text-sm text-muted-foreground">
                    {checkIn ? format(checkIn, "MMM dd, yyyy") : "Add date"}
                  </div>
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={checkIn}
                onSelect={setCheckIn}
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button 
                variant="ghost" 
                className="h-14 rounded-none justify-start px-3 hover:bg-accent"
              >
                <div className="text-left">
                  <div className="text-xs font-semibold uppercase">Checkout</div>
                  <div className="text-sm text-muted-foreground">
                    {checkOut ? format(checkOut, "MMM dd, yyyy") : "Add date"}
                  </div>
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                disabled={(date) => date < (checkIn || new Date())}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guest Selector */}
        <Popover open={guestsOpen} onOpenChange={setGuestsOpen}>
          <PopoverTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full h-14 justify-start px-3 mb-4"
            >
              <div className="text-left">
                <div className="text-xs font-semibold uppercase">Guests</div>
                <div className="text-sm text-muted-foreground">
                  {guests} {guests === 1 ? "guest" : "guests"}
                </div>
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="start">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Guests</div>
                  <div className="text-sm text-muted-foreground">Maximum {maxGuests} guests</div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    disabled={guests <= 1}
                  >
                    -
                  </Button>
                  <span className="w-8 text-center font-semibold">{guests}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => {
                      if (guests < maxGuests) {
                        setGuests(guests + 1);
                      }
                    }}
                    disabled={guests >= maxGuests}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Reserve Button */}
        <Button 
          className="w-full h-12 text-base font-semibold mb-4"
          onClick={handleReserve}
        >
          Reserve
        </Button>

        <p className="text-center text-sm text-muted-foreground mb-4">
          You won't be charged yet
        </p>

        {/* Price Breakdown */}
        {nights > 0 && (
          <div className="space-y-3">
            <Separator />
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-sm">
                <span className="underline">${pricePerNight} x {nights} nights</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="underline">Cleaning fee</span>
                <span>${cleaningFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="underline">Service fee</span>
                <span>${serviceFee.toFixed(2)}</span>
              </div>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
