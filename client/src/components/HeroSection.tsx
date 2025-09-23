import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Users, Utensils, MapPin, Heart } from "lucide-react";
import heroImage from '@assets/generated_images/Community_food_sharing_hero_826910c4.png';

interface HeroSectionProps {
  userRole?: 'donor' | 'recipient' | 'admin' | null;
}

export default function HeroSection({ userRole = null }: HeroSectionProps) {
  const handleGetStarted = () => {
    console.log('Get started clicked');
  };

  const handleLearnMore = () => {
    console.log('Learn more clicked');
  };

  const handlePostDonation = () => {
    console.log('Post donation clicked');
  };

  const handleBrowseFood = () => {
    console.log('Browse food clicked');
  };

  const getCallToAction = () => {
    switch (userRole) {
      case 'donor':
        return (
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={handlePostDonation} data-testid="button-hero-post-donation">
              Post Food Donation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" onClick={handleBrowseFood} data-testid="button-hero-view-donations">
              View My Donations
            </Button>
          </div>
        );
      case 'recipient':
        return (
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={handleBrowseFood} data-testid="button-hero-browse-food">
              Browse Available Food
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" onClick={handleLearnMore} data-testid="button-hero-my-claims">
              View My Claims
            </Button>
          </div>
        );
      case 'admin':
        return (
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={handleGetStarted} data-testid="button-hero-admin-dashboard">
              Admin Dashboard
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" onClick={handleLearnMore} data-testid="button-hero-system-stats">
              System Statistics
            </Button>
          </div>
        );
      default:
        return (
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={handleGetStarted} data-testid="button-hero-get-started">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" onClick={handleLearnMore} data-testid="button-hero-learn-more">
              Learn More
            </Button>
          </div>
        );
    }
  };

  const getMainHeading = () => {
    switch (userRole) {
      case 'donor':
        return "Share Your Surplus Food with Those in Need";
      case 'recipient':
        return "Find Fresh Food Available in Your Community";
      case 'admin':
        return "Manage the Food Sharing Community";
      default:
        return "Connecting Food Donors with Recipients";
    }
  };

  const getSubHeading = () => {
    switch (userRole) {
      case 'donor':
        return "Turn your extra food into meals for families in need. Post donations and make a direct impact in your community.";
      case 'recipient':
        return "Access fresh, quality food donations from local restaurants, stores, and community members near you.";
      case 'admin':
        return "Monitor platform activity, approve users, and help build a stronger food sharing community.";
      default:
        return "Reduce food waste and help address hunger by connecting surplus food with charities, food banks, and families in need.";
    }
  };

  return (
    <section className="relative">
      {/* Hero Image with Dark Overlay */}
      <div className="relative h-[50vh] min-h-[400px] bg-cover bg-center bg-no-repeat overflow-hidden">
        <img 
          src={heroImage} 
          alt="Community members sharing food together"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark wash gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
        
        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight" data-testid="heading-hero">
                {getMainHeading()}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed" data-testid="text-hero-subtitle">
                {getSubHeading()}
              </p>
              <div className="mb-8">
                {getCallToAction()}
              </div>
              
              {/* Trust indicators */}
              {!userRole && (
                <div className="flex flex-wrap items-center gap-6 text-white/80">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    <span className="text-sm">1,200+ Members</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Utensils className="h-5 w-5" />
                    <span className="text-sm">5,000+ Meals Shared</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    <span className="text-sm">50+ Locations</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Utensils className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2" data-testid="stat-meals">12,500+</h3>
                <p className="text-muted-foreground">Meals Rescued</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-chart-2" />
                </div>
                <h3 className="text-2xl font-bold mb-2" data-testid="stat-families">2,800+</h3>
                <p className="text-muted-foreground">Families Helped</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2" data-testid="stat-impact">85%</h3>
                <p className="text-muted-foreground">Waste Reduction</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}