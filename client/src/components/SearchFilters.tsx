import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Search, MapPin, Filter, X, ChevronDown } from "lucide-react";
import { useState } from "react";

interface SearchFiltersProps {
  onFiltersChange?: (filters: any) => void;
}

export default function SearchFilters({ onFiltersChange }: SearchFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [distance, setDistance] = useState("5");
  const [foodTypes, setFoodTypes] = useState<string[]>([]);
  const [urgency, setUrgency] = useState("all");
  const [sortBy, setSortBy] = useState("distance");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  const handleSearch = () => {
    const filters = {
      query: searchQuery,
      location,
      distance,
      foodTypes,
      urgency,
      sortBy
    };
    console.log('Search with filters:', filters);
    onFiltersChange?.(filters);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setLocation("");
    setDistance("5");
    setFoodTypes([]);
    setUrgency("all");
    setSortBy("distance");
    setActiveFiltersCount(0);
    console.log('Filters cleared');
  };

  const handleFoodTypeChange = (type: string, checked: boolean) => {
    if (checked) {
      setFoodTypes([...foodTypes, type]);
    } else {
      setFoodTypes(foodTypes.filter(t => t !== type));
    }
  };

  const handleLocationDetect = () => {
    console.log('Detecting current location...');
    setLocation("Detecting...");
    // Simulate location detection
    setTimeout(() => {
      setLocation("Downtown, New York");
    }, 1500);
  };

  const calculateActiveFilters = () => {
    let count = 0;
    if (searchQuery) count++;
    if (location) count++;
    if (distance !== "5") count++;
    if (foodTypes.length > 0) count++;
    if (urgency !== "all") count++;
    if (sortBy !== "distance") count++;
    setActiveFiltersCount(count);
  };

  // Calculate active filters when filters change
  useState(() => {
    calculateActiveFilters();
  });

  return (
    <Card className="w-full" data-testid="card-search-filters">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Find Available Food
          </span>
          {activeFiltersCount > 0 && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" data-testid="badge-active-filters">
                {activeFiltersCount} active
              </Badge>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleClearFilters}
                data-testid="button-clear-filters"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Main Search */}
        <div className="flex gap-2">
          <div className="flex-1">
            <Input 
              placeholder="Search for food items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-query"
            />
          </div>
          <Button onClick={handleSearch} data-testid="button-search">
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* Location and Distance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Location</label>
            <div className="flex gap-2">
              <Input 
                placeholder="Enter your location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                data-testid="input-location"
              />
              <Button 
                variant="outline" 
                size="icon"
                onClick={handleLocationDetect}
                data-testid="button-detect-location"
              >
                <MapPin className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Distance</label>
            <Select value={distance} onValueChange={setDistance}>
              <SelectTrigger data-testid="select-distance">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Within 1 km</SelectItem>
                <SelectItem value="5">Within 5 km</SelectItem>
                <SelectItem value="10">Within 10 km</SelectItem>
                <SelectItem value="25">Within 25 km</SelectItem>
                <SelectItem value="all">Any distance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2">
          <Button 
            variant={urgency === "urgent" ? "default" : "outline"} 
            size="sm"
            onClick={() => setUrgency(urgency === "urgent" ? "all" : "urgent")}
            data-testid="filter-urgent"
          >
            Urgent (expires soon)
          </Button>
          <Button 
            variant={sortBy === "newest" ? "default" : "outline"} 
            size="sm"
            onClick={() => setSortBy(sortBy === "newest" ? "distance" : "newest")}
            data-testid="filter-newest"
          >
            Recently Added
          </Button>
          <Button 
            variant={foodTypes.includes("vegetarian") ? "default" : "outline"} 
            size="sm"
            onClick={() => handleFoodTypeChange("vegetarian", !foodTypes.includes("vegetarian"))}
            data-testid="filter-vegetarian"
          >
            Vegetarian
          </Button>
        </div>

        {/* Advanced Filters */}
        <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between" data-testid="button-advanced-filters">
              <span className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Advanced Filters
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
            </Button>
          </CollapsibleTrigger>
          
          <CollapsibleContent className="space-y-4 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Food Types */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Food Type</label>
                <div className="space-y-2">
                  {['vegetarian', 'non-vegetarian', 'vegan'].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox 
                        id={type}
                        checked={foodTypes.includes(type)}
                        onCheckedChange={(checked) => handleFoodTypeChange(type, !!checked)}
                        data-testid={`checkbox-${type}`}
                      />
                      <label htmlFor={type} className="text-sm capitalize">
                        {type.replace('-', ' ')}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sort Options */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger data-testid="select-sort">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="distance">Nearest First</SelectItem>
                    <SelectItem value="newest">Recently Added</SelectItem>
                    <SelectItem value="expiry">Expires Soonest</SelectItem>
                    <SelectItem value="quantity">Largest Quantity</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Urgency Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Urgency</label>
              <Select value={urgency} onValueChange={setUrgency}>
                <SelectTrigger data-testid="select-urgency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Items</SelectItem>
                  <SelectItem value="urgent">Urgent (expires in 2 hours)</SelectItem>
                  <SelectItem value="today">Expires Today</SelectItem>
                  <SelectItem value="tomorrow">Expires Tomorrow</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Search Button */}
        <Button 
          onClick={handleSearch} 
          className="w-full" 
          size="lg"
          data-testid="button-search-main"
        >
          <Search className="h-4 w-4 mr-2" />
          Search Available Food
        </Button>
      </CardContent>
    </Card>
  );
}