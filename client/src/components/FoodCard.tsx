import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Clock, Users, Utensils } from "lucide-react";
import { useState } from "react";

interface FoodCardProps {
  id: string;
  title: string;
  description: string;
  quantity: string;
  foodType: 'vegetarian' | 'non-vegetarian' | 'vegan';
  expiryTime: string;
  location: string;
  distance: string;
  donorName: string;
  donorAvatar?: string;
  imageUrl: string;
  status: 'available' | 'claimed' | 'expired';
  userRole?: 'donor' | 'recipient' | 'admin' | null;
  servings?: number;
}

export default function FoodCard({
  id,
  title,
  description,
  quantity,
  foodType,
  expiryTime,
  location,
  distance,
  donorName,
  donorAvatar,
  imageUrl,
  status,
  userRole,
  servings
}: FoodCardProps) {
  const [currentStatus, setCurrentStatus] = useState(status);
  const [isLoading, setIsLoading] = useState(false);

  const handleClaim = async () => {
    setIsLoading(true);
    console.log(`Claiming food item ${id}`);
    // Simulate API call
    setTimeout(() => {
      setCurrentStatus('claimed');
      setIsLoading(false);
    }, 1000);
  };

  const handleContact = () => {
    console.log(`Contacting donor for item ${id}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-primary text-primary-foreground';
      case 'claimed': return 'bg-chart-2 text-white';
      case 'expired': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getFoodTypeColor = (type: string) => {
    switch (type) {
      case 'vegetarian': return 'bg-green-100 text-green-800';
      case 'non-vegetarian': return 'bg-red-100 text-red-800';
      case 'vegan': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const isExpiringSoon = () => {
    // Simple check for demo - in real app would parse actual time
    return expiryTime.includes('hour') || expiryTime.includes('30 min');
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-200" data-testid={`card-food-${id}`}>
      <div className="relative">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className={getStatusColor(currentStatus)} data-testid={`status-${currentStatus}`}>
            {currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)}
          </Badge>
          {isExpiringSoon() && currentStatus === 'available' && (
            <Badge variant="destructive" data-testid="badge-urgent">
              Urgent
            </Badge>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className={getFoodTypeColor(foodType)} data-testid={`type-${foodType}`}>
            {foodType.charAt(0).toUpperCase() + foodType.slice(1)}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg leading-tight" data-testid={`title-${id}`}>
              {title}
            </h3>
            <p className="text-muted-foreground text-sm mt-1" data-testid={`description-${id}`}>
              {description}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Utensils className="h-4 w-4" />
              <span data-testid={`quantity-${id}`}>{quantity}</span>
            </div>
            {servings && (
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span data-testid={`servings-${id}`}>{servings} servings</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span data-testid={`expiry-${id}`}>Expires in {expiryTime}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span data-testid={`location-${id}`}>{location}</span>
              <span className="text-primary font-medium">• {distance}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={donorAvatar} alt={donorName} />
              <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                {donorName.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground" data-testid={`donor-${id}`}>
              Donated by {donorName}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        {userRole === 'recipient' && currentStatus === 'available' ? (
          <div className="flex gap-2 w-full">
            <Button 
              onClick={handleClaim}
              disabled={isLoading}
              className="flex-1"
              data-testid={`button-claim-${id}`}
            >
              {isLoading ? 'Claiming...' : 'Claim Food'}
            </Button>
            <Button 
              variant="outline" 
              onClick={handleContact}
              data-testid={`button-contact-${id}`}
            >
              Contact
            </Button>
          </div>
        ) : userRole === 'recipient' && currentStatus === 'claimed' ? (
          <Button variant="outline" className="w-full" onClick={handleContact} data-testid={`button-contact-claimed-${id}`}>
            Contact Donor
          </Button>
        ) : userRole === 'donor' ? (
          <Button variant="outline" className="w-full" onClick={handleContact} data-testid={`button-manage-${id}`}>
            Manage Donation
          </Button>
        ) : (
          <Button variant="outline" className="w-full" disabled data-testid={`button-view-${id}`}>
            {currentStatus === 'available' ? 'Sign in to Claim' : 'Not Available'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}