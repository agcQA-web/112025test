"use client";

import { useState } from "react";
import { 
  Home, Users, Bed, Bath, Wifi, Tv, 
  Car, Wind, Waves, Coffee, ChevronDown, ChevronUp 
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface PropertyDetailsProps {
  title?: string;
  location?: string;
  hostName?: string;
  hostAvatar?: string;
  guests?: number;
  bedrooms?: number;
  bathrooms?: number;
  description?: string;
}

export default function PropertyDetails({
  title = "Stunning Beachfront Villa with Ocean Views",
  location = "Malibu, California",
  hostName = "Sarah Johnson",
  hostAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  guests = 6,
  bedrooms = 3,
  bathrooms = 2,
  description = "Escape to this breathtaking beachfront villa where luxury meets tranquility. Wake up to panoramic ocean views from every room, enjoy your morning coffee on the expansive deck, and fall asleep to the sound of waves. This meticulously designed home features floor-to-ceiling windows, a gourmet kitchen, and direct beach access. Perfect for families or groups seeking an unforgettable coastal retreat. The open-concept living space flows seamlessly to outdoor entertaining areas, complete with a fire pit and outdoor dining. Located in exclusive Malibu, you'll have privacy while being minutes from world-class restaurants and shopping."
}: PropertyDetailsProps) {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const amenities = [
    { icon: Wifi, label: "Fast WiFi" },
    { icon: Tv, label: "4K TV" },
    { icon: Car, label: "Free parking" },
    { icon: Wind, label: "Air conditioning" },
    { icon: Waves, label: "Beach access" },
    { icon: Coffee, label: "Coffee maker" }
  ];

  const truncatedDescription = description.slice(0, 200) + "...";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">{title}</h1>
        <p className="text-muted-foreground">{location}</p>
      </div>

      <Separator />

      {/* Host Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarImage src={hostAvatar} alt={hostName} />
            <AvatarFallback>{hostName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-lg">Hosted by {hostName}</p>
            <p className="text-sm text-muted-foreground">Superhost · 5 years hosting</p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Property Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-muted-foreground" />
          <div>
            <p className="font-semibold">{guests} guests</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Bed className="h-6 w-6 text-muted-foreground" />
          <div>
            <p className="font-semibold">{bedrooms} bedrooms</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Bath className="h-6 w-6 text-muted-foreground" />
          <div>
            <p className="font-semibold">{bathrooms} bathrooms</p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Description */}
      <div>
        <h2 className="text-xl font-semibold mb-4">About this place</h2>
        <p className="text-muted-foreground leading-relaxed">
          {showFullDescription ? description : truncatedDescription}
        </p>
        <Button 
          variant="link" 
          className="px-0 font-semibold mt-2"
          onClick={() => setShowFullDescription(!showFullDescription)}
        >
          {showFullDescription ? (
            <>Show less <ChevronUp className="ml-1 h-4 w-4" /></>
          ) : (
            <>Show more <ChevronDown className="ml-1 h-4 w-4" /></>
          )}
        </Button>
      </div>

      <Separator />

      {/* Amenities */}
      <div>
        <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
        <div className="grid grid-cols-2 gap-4">
          {amenities.map((amenity, index) => (
            <div key={index} className="flex items-center gap-3">
              <amenity.icon className="h-6 w-6 text-muted-foreground" />
              <span>{amenity.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
