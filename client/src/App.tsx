import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

// Components
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import SearchFilters from "./components/SearchFilters";
import FoodCard from "./components/FoodCard";
import DashboardCard from "./components/DashboardCard";
import PostDonationForm from "./components/PostDonationForm";
import ThemeToggle from "./components/ThemeToggle";

// Generated images
import produceImage from '@assets/generated_images/Fresh_produce_donation_box_a33ac358.png';
import mealsImage from '@assets/generated_images/Prepared_meal_containers_5d487693.png';
import bakeryImage from '@assets/generated_images/Bakery_donation_items_82c92275.png';

// Icons
import { Utensils, Users, MapPin, Heart, AlertTriangle, Package, Settings, LogOut, User } from "lucide-react";

// Mock data for prototype - TODO: remove mock functionality
const mockFoodItems = [
  {
    id: "1",
    title: "Fresh Vegetable Box",
    description: "Mixed seasonal vegetables including tomatoes, lettuce, carrots, and more",
    quantity: "2-3 kg",
    foodType: 'vegetarian' as const,
    expiryTime: "2 hours",
    location: "Downtown Community Center",
    distance: "0.5 km away",
    donorName: "Green Grocer",
    imageUrl: produceImage,
    status: 'available' as const,
    servings: 8
  },
  {
    id: "2",
    title: "Prepared Lunch Meals",
    description: "Healthy home-cooked meals with rice, vegetables, and protein",
    quantity: "10 containers",
    foodType: 'non-vegetarian' as const,
    expiryTime: "4 hours",
    location: "Sunny Restaurant",
    distance: "1.2 km away",
    donorName: "Chef Maria",
    imageUrl: mealsImage,
    status: 'available' as const,
    servings: 10
  },
  {
    id: "3",
    title: "Fresh Bakery Items",
    description: "Artisanal bread, pastries, and baked goods from today",
    quantity: "15 items",
    foodType: 'vegetarian' as const,
    expiryTime: "6 hours",
    location: "Corner Bakery",
    distance: "0.8 km away",
    donorName: "Baker John",
    imageUrl: bakeryImage,
    status: 'claimed' as const,
    servings: 20
  },
  {
    id: "4",
    title: "Organic Produce",
    description: "Fresh organic vegetables and fruits",
    quantity: "5 kg",
    foodType: 'vegan' as const,
    expiryTime: "12 hours",
    location: "Farmer's Market",
    distance: "2.1 km away",
    donorName: "Organic Farm",
    imageUrl: produceImage,
    status: 'available' as const,
    servings: 15
  }
];

type UserRole = 'donor' | 'recipient' | 'admin' | null;

// Home Page Component
function HomePage({ userRole }: { userRole: UserRole }) {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection userRole={userRole} />
      
      {/* Quick Browse Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Available Food Near You</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover fresh food donations from local restaurants, stores, and community members
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockFoodItems.slice(0, 4).map((item) => (
              <FoodCard
                key={item.id}
                {...item}
                userRole={userRole}
              />
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button size="lg" data-testid="button-browse-all">
              Browse All Available Food
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

// Browse Page Component
function BrowsePage({ userRole }: { userRole: UserRole }) {
  const [filteredItems, setFilteredItems] = useState(mockFoodItems);

  const handleFiltersChange = (filters: any) => {
    console.log('Applying filters:', filters);
    // TODO: remove mock functionality - implement real filtering
    setFilteredItems(mockFoodItems);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Browse Available Food</h1>
          <p className="text-muted-foreground">
            Find fresh food donations in your area and help reduce food waste
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <SearchFilters onFiltersChange={handleFiltersChange} />
          </div>
          
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-muted-foreground">
                {filteredItems.length} items found
              </p>
              <div className="flex gap-2">
                <Badge variant="outline">All</Badge>
                <Badge variant="outline">Urgent</Badge>
                <Badge variant="outline">Vegetarian</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <FoodCard
                  key={item.id}
                  {...item}
                  userRole={userRole}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dashboard Page Component
function DashboardPage({ userRole }: { userRole: UserRole }) {
  const getDashboardTitle = () => {
    switch (userRole) {
      case 'donor': return 'Donor Dashboard';
      case 'recipient': return 'Recipient Dashboard';
      case 'admin': return 'Admin Dashboard';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">{getDashboardTitle()}</h1>
          <p className="text-muted-foreground">
            {userRole === 'donor' && "Manage your food donations and track your impact"}
            {userRole === 'recipient' && "Track your claims and find new food opportunities"}
            {userRole === 'admin' && "Monitor platform activity and manage users"}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {userRole === 'donor' && (
            <>
              <DashboardCard
                title="Total Donations"
                value="156"
                description="Food items posted this month"
                trend={{ value: 12, direction: 'up', label: 'from last month' }}
                icon={<Package className="h-4 w-4" />}
                variant="success"
                actions={{
                  primary: { label: 'Add New', onClick: () => console.log('Add donation') },
                  secondary: { label: 'View All', onClick: () => console.log('View donations') }
                }}
              />
              <DashboardCard
                title="Meals Served"
                value="2,847"
                description="People fed through donations"
                trend={{ value: 8, direction: 'up', label: 'this week' }}
                icon={<Utensils className="h-4 w-4" />}
                variant="info"
              />
              <DashboardCard
                title="Active Items"
                value="12"
                description="Currently available donations"
                icon={<Users className="h-4 w-4" />}
                actions={{
                  primary: { label: 'Manage', onClick: () => console.log('Manage') }
                }}
              />
            </>
          )}
          
          {userRole === 'recipient' && (
            <>
              <DashboardCard
                title="Foods Claimed"
                value="47"
                description="Items you've received this month"
                trend={{ value: 15, direction: 'up', label: 'from last month' }}
                icon={<Utensils className="h-4 w-4" />}
                variant="success"
              />
              <DashboardCard
                title="Active Claims"
                value="3"
                description="Items currently being processed"
                icon={<Users className="h-4 w-4" />}
                actions={{
                  primary: { label: 'View Claims', onClick: () => console.log('View claims') }
                }}
              />
              <DashboardCard
                title="Nearby Items"
                value="18"
                description="Available within 5km"
                icon={<MapPin className="h-4 w-4" />}
                variant="info"
                actions={{
                  primary: { label: 'Browse', onClick: () => console.log('Browse') }
                }}
              />
            </>
          )}
          
          {userRole === 'admin' && (
            <>
              <DashboardCard
                title="Total Users"
                value="1,247"
                description="Registered platform members"
                trend={{ value: 5, direction: 'up', label: 'this week' }}
                icon={<Users className="h-4 w-4" />}
                variant="info"
              />
              <DashboardCard
                title="Active Donations"
                value="89"
                description="Currently available items"
                icon={<Package className="h-4 w-4" />}
                variant="success"
              />
              <DashboardCard
                title="Pending Approvals"
                value="5"
                description="Users awaiting verification"
                icon={<AlertTriangle className="h-4 w-4" />}
                variant="warning"
                actions={{
                  primary: { label: 'Review', onClick: () => console.log('Review pending') }
                }}
              />
            </>
          )}
        </div>
        
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* TODO: remove mock functionality */}
              <div className="flex items-center justify-between py-2 border-b">
                <div>
                  <p className="font-medium">Fresh Vegetable Box claimed</p>
                  <p className="text-sm text-muted-foreground">2 hours ago</p>
                </div>
                <Badge variant="secondary">Completed</Badge>
              </div>
              <div className="flex items-center justify-between py-2 border-b">
                <div>
                  <p className="font-medium">New donation posted</p>
                  <p className="text-sm text-muted-foreground">4 hours ago</p>
                </div>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">Bakery items distributed</p>
                  <p className="text-sm text-muted-foreground">6 hours ago</p>
                </div>
                <Badge variant="secondary">Completed</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Post Donation Page
function PostDonationPage() {
  const handleSubmit = (data: any) => {
    console.log('Donation submitted:', data);
    // TODO: remove mock functionality - implement real submission
    alert('Donation posted successfully!');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <PostDonationForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

// User Selection Component (for prototype demo)
function UserRoleSelector({ currentRole, onRoleChange }: { currentRole: UserRole, onRoleChange: (role: UserRole) => void }) {
  return (
    <Card className="fixed bottom-4 right-4 z-50 w-80" data-testid="card-role-selector">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">Demo User Role</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={currentRole === null ? "default" : "outline"}
            size="sm"
            onClick={() => onRoleChange(null)}
            data-testid="button-role-guest"
          >
            Guest
          </Button>
          <Button
            variant={currentRole === 'donor' ? "default" : "outline"}
            size="sm"
            onClick={() => onRoleChange('donor')}
            data-testid="button-role-donor"
          >
            Donor
          </Button>
          <Button
            variant={currentRole === 'recipient' ? "default" : "outline"}
            size="sm"
            onClick={() => onRoleChange('recipient')}
            data-testid="button-role-recipient"
          >
            Recipient
          </Button>
          <Button
            variant={currentRole === 'admin' ? "default" : "outline"}
            size="sm"
            onClick={() => onRoleChange('admin')}
            data-testid="button-role-admin"
          >
            Admin
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Switch between user roles to see different views
        </p>
      </CardContent>
    </Card>
  );
}

function Router({ userRole }: { userRole: UserRole }) {
  return (
    <Switch>
      <Route path="/" component={() => <HomePage userRole={userRole} />} />
      <Route path="/browse" component={() => <BrowsePage userRole={userRole} />} />
      <Route path="/dashboard" component={() => <DashboardPage userRole={userRole} />} />
      <Route path="/post-donation" component={PostDonationPage} />
      <Route path="/about">
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Card className="max-w-2xl mx-4">
            <CardHeader>
              <CardTitle>How FoodShare Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>FoodShare connects food donors with recipients to reduce waste and fight hunger.</p>
              <div className="grid gap-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Utensils className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Donors Post Food</h3>
                    <p className="text-sm text-muted-foreground">Restaurants, stores, and individuals post surplus food</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-chart-2/10 rounded-full flex items-center justify-center">
                    <MapPin className="h-4 w-4 text-chart-2" />
                  </div>
                  <div>
                    <h3 className="font-medium">Recipients Find Food</h3>
                    <p className="text-sm text-muted-foreground">Charities and food banks discover nearby donations</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center">
                    <Heart className="h-4 w-4 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="font-medium">Community Impact</h3>
                    <p className="text-sm text-muted-foreground">Reduce waste while helping feed families in need</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Route>
      <Route component={() => (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
            <p className="text-muted-foreground mb-4">The page you're looking for doesn't exist.</p>
            <Button>
              <a href="/">Go Home</a>
            </Button>
          </div>
        </div>
      )} />
    </Switch>
  );
}

function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState("Guest User");

  // Update username based on role - TODO: remove mock functionality
  const handleRoleChange = (role: UserRole) => {
    setUserRole(role);
    switch (role) {
      case 'donor':
        setUserName("John Doe");
        break;
      case 'recipient':
        setUserName("Sarah Wilson");
        break;
      case 'admin':
        setUserName("Mike Admin");
        break;
      default:
        setUserName("Guest User");
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header 
            userRole={userRole} 
            userName={userName} 
            notifications={userRole ? Math.floor(Math.random() * 5) + 1 : 0} 
          />
          
          <main>
            <Router userRole={userRole} />
          </main>
          
          {/* Fixed Theme Toggle */}
          <div className="fixed bottom-4 left-4 z-50">
            <ThemeToggle />
          </div>
          
          {/* Demo Role Selector */}
          <UserRoleSelector currentRole={userRole} onRoleChange={handleRoleChange} />
        </div>
        
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
