"use client";

import { Separator } from "@/components/ui/separator";

interface LocationMapProps {
  location?: string;
  coordinates?: { lat: number; lng: number };
}

export default function LocationMap({
  location = "Malibu, California, United States",
  coordinates = { lat: 34.0259, lng: -118.7798 }
}: LocationMapProps) {
  // Using Google Maps embed with approximate location
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52901.99479476929!2d${coordinates.lng}!3d${coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80e81da9f908d63f%3A0x93b72d71b2ea8c5a!2sMalibu%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890`;

  return (
    <div className="space-y-6">
      <Separator />
      
      <div>
        <h2 className="text-2xl font-semibold mb-2">Where you'll be</h2>
        <p className="text-muted-foreground mb-6">{location}</p>

        {/* Map Container */}
        <div className="relative w-full h-[400px] rounded-xl overflow-hidden border">
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Property location map"
          />
        </div>

        <div className="mt-6 space-y-2">
          <p className="font-semibold">About the location</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Located in the heart of Malibu, this property offers the perfect blend of privacy and convenience. 
            You'll be steps from pristine beaches and minutes from world-class dining, shopping, and entertainment. 
            The area is known for its stunning coastal views, excellent surfing conditions, and beautiful hiking trails. 
            Nearby attractions include the Getty Villa, Malibu Pier, and numerous state beaches.
          </p>
        </div>
      </div>
    </div>
  );
}
