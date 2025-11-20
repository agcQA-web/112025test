"use client";

import { useState } from "react";
import { Star, ChevronDown, ChevronUp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface Review {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
}

interface ReviewsSectionProps {
  overallRating?: number;
  totalReviews?: number;
  reviews?: Review[];
}

export default function ReviewsSection({
  overallRating = 4.95,
  totalReviews = 128,
  reviews = [
    {
      id: 1,
      author: "Michael Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      rating: 5,
      date: "December 2023",
      text: "This place exceeded all expectations! The ocean views are absolutely stunning, and the house is even more beautiful in person. Sarah was an excellent host - very responsive and provided great local recommendations. The beach access was perfect for morning walks. We celebrated a family reunion here and everyone loved it. The kitchen was well-equipped for cooking, and the outdoor space was ideal for gatherings. Can't wait to come back!"
    },
    {
      id: 2,
      author: "Emily Rodriguez",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      rating: 5,
      date: "November 2023",
      text: "Absolutely magical stay! The sound of the waves was so relaxing. The home is impeccably clean and beautifully decorated. Every detail was thoughtfully considered. We spent our days on the private beach and evenings around the fire pit. The location is perfect - quiet and private but close to great restaurants. Sarah's communication was excellent throughout. Highly recommend for anyone looking for a luxurious beach getaway!"
    },
    {
      id: 3,
      author: "David Thompson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      rating: 5,
      date: "October 2023",
      text: "Perfect spot for a relaxing vacation. The views are incredible and the house has everything you need. Great location in Malibu with easy access to hiking trails and beaches. The beds were comfortable and the WiFi was fast enough for remote work. Would definitely stay again!"
    },
    {
      id: 4,
      author: "Jessica Park",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
      rating: 5,
      date: "September 2023",
      text: "This villa is a dream! Waking up to ocean views every morning was priceless. The outdoor dining area became our favorite spot. Sarah thought of everything - from beach towels to a well-stocked kitchen. The neighborhood is beautiful and safe. Perfect for families or couples. We're already planning our next visit!"
    }
  ]
}: ReviewsSectionProps) {
  const [expandedReviews, setExpandedReviews] = useState<Set<number>>(new Set());

  const toggleReview = (id: number) => {
    const newExpanded = new Set(expandedReviews);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedReviews(newExpanded);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`h-4 w-4 ${i < rating ? 'fill-current text-foreground' : 'text-muted-foreground'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <Separator />
      
      {/* Overall Rating */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Star className="h-6 w-6 fill-current" />
          <h2 className="text-2xl font-semibold">{overallRating}</h2>
          <span className="text-muted-foreground">· {totalReviews} reviews</span>
        </div>

        {/* Rating Categories */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { label: "Cleanliness", value: 4.9 },
            { label: "Communication", value: 5.0 },
            { label: "Check-in", value: 4.9 },
            { label: "Accuracy", value: 5.0 },
            { label: "Location", value: 4.8 },
            { label: "Value", value: 4.9 }
          ].map((category, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm">{category.label}</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-1 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-foreground rounded-full"
                    style={{ width: `${(category.value / 5) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-semibold w-8">{category.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review) => {
          const isExpanded = expandedReviews.has(review.id);
          const shouldTruncate = review.text.length > 200;
          const displayText = isExpanded || !shouldTruncate 
            ? review.text 
            : review.text.slice(0, 200) + "...";

          return (
            <Card key={review.id} className="border-none shadow-none">
              <CardContent className="p-0">
                <div className="flex items-start gap-4 mb-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={review.avatar} alt={review.author} />
                    <AvatarFallback>{review.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{review.author}</p>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                </div>
                
                <div className="mb-2">
                  {renderStars(review.rating)}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {displayText}
                </p>

                {shouldTruncate && (
                  <Button 
                    variant="link" 
                    className="px-0 h-auto font-semibold text-sm mt-2"
                    onClick={() => toggleReview(review.id)}
                  >
                    {isExpanded ? (
                      <>Show less <ChevronUp className="ml-1 h-3 w-3" /></>
                    ) : (
                      <>Show more <ChevronDown className="ml-1 h-3 w-3" /></>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
