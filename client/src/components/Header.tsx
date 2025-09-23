import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Bell, Plus, MapPin, User, Settings, LogOut, Menu } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  userRole?: 'donor' | 'recipient' | 'admin' | null;
  userName?: string;
  notifications?: number;
}

export default function Header({ userRole = null, userName = "Guest", notifications = 0 }: HeaderProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePostDonation = () => {
    console.log('Post donation clicked');
  };

  const handleNotifications = () => {
    console.log('Notifications clicked');
  };

  const handleProfileAction = (action: string) => {
    console.log(`${action} clicked`);
    setMobileMenuOpen(false);
  };

  const getRoleColor = (role: string | null) => {
    switch (role) {
      case 'donor': return 'bg-primary text-primary-foreground';
      case 'recipient': return 'bg-chart-2 text-white';
      case 'admin': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and main nav */}
          <div className="flex items-center gap-6">
            <Link href="/" data-testid="link-home">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">FS</span>
                </div>
                <span className="font-semibold text-lg">FoodShare</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/browse" data-testid="link-browse">
                <Button variant={location === "/browse" ? "default" : "ghost"} size="sm">
                  Browse Food
                </Button>
              </Link>
              <Link href="/about" data-testid="link-about">
                <Button variant={location === "/about" ? "default" : "ghost"} size="sm">
                  How it Works
                </Button>
              </Link>
              {userRole === 'admin' && (
                <Link href="/admin" data-testid="link-admin">
                  <Button variant={location === "/admin" ? "default" : "ghost"} size="sm">
                    Admin
                  </Button>
                </Link>
              )}
            </nav>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            {/* Post Donation Button - Only for donors or logged out users */}
            {(userRole === 'donor' || !userRole) && (
              <Button 
                onClick={handlePostDonation}
                className="hidden sm:flex"
                data-testid="button-post-donation"
              >
                <Plus className="h-4 w-4 mr-2" />
                Post Donation
              </Button>
            )}

            {userRole ? (
              <>
                {/* Notifications */}
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={handleNotifications}
                  className="relative"
                  data-testid="button-notifications"
                >
                  <Bell className="h-5 w-5" />
                  {notifications > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                    >
                      {notifications > 9 ? '9+' : notifications}
                    </Badge>
                  )}
                </Button>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild data-testid="button-user-menu">
                    <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="" alt={userName} />
                        <AvatarFallback className={getRoleColor(userRole)}>
                          {userName.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium">{userName}</p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {userRole} Account
                        </p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleProfileAction('profile')} data-testid="menu-profile">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleProfileAction('dashboard')} data-testid="menu-dashboard">
                      <MapPin className="mr-2 h-4 w-4" />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleProfileAction('settings')} data-testid="menu-settings">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleProfileAction('logout')} data-testid="menu-logout">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                {/* Not logged in */}
                <Link href="/login" data-testid="link-login">
                  <Button variant="ghost" size="sm">
                    Log In
                  </Button>
                </Link>
                <Link href="/signup" data-testid="link-signup">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col gap-2">
              <Link href="/browse" data-testid="mobile-link-browse">
                <Button variant="ghost" className="w-full justify-start" onClick={() => setMobileMenuOpen(false)}>
                  Browse Food
                </Button>
              </Link>
              <Link href="/about" data-testid="mobile-link-about">
                <Button variant="ghost" className="w-full justify-start" onClick={() => setMobileMenuOpen(false)}>
                  How it Works
                </Button>
              </Link>
              {(userRole === 'donor' || !userRole) && (
                <Button 
                  onClick={() => {
                    handlePostDonation();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full justify-start"
                  data-testid="mobile-button-post-donation"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Post Donation
                </Button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}