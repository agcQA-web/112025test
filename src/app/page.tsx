import PropertyGallery from "@/components/property/PropertyGallery";
import BookingCard from "@/components/property/BookingCard";
import PropertyDetails from "@/components/property/PropertyDetails";
import ReviewsSection from "@/components/property/ReviewsSection";
import LocationMap from "@/components/property/LocationMap";

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation placeholder */}
      <header className="border-b sticky top-0 bg-background z-40">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-primary">airbnb</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Gallery Section */}
        <div className="mb-8">
          <PropertyGallery />
        </div>

        {/* Two Column Layout: Details + Booking Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2 space-y-8">
            <PropertyDetails />
            <ReviewsSection />
            <LocationMap />
          </div>

          {/* Right Column - Booking Card (Sticky on Desktop) */}
          <div className="lg:col-span-1">
            <BookingCard />
          </div>
        </div>

        {/* Mobile Bottom Bar for Booking */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t p-4 z-50">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold">$150 <span className="text-sm font-normal text-muted-foreground">/ night</span></div>
              <div className="text-sm text-muted-foreground">★ 4.95 (128 reviews)</div>
            </div>
            <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              Reserve
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-16 py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Safety information</li>
                <li>Cancellation options</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Community</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Airbnb.org</li>
                <li>Support Afghan refugees</li>
                <li>Combating discrimination</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Hosting</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Try hosting</li>
                <li>AirCover for Hosts</li>
                <li>Explore hosting resources</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Airbnb</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Newsroom</li>
                <li>Learn about new features</li>
                <li>Careers</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2024 Airbnb Clone. Built with Next.js and Tailwind CSS
          </div>
        </div>
      </footer>
    </div>
  );
}