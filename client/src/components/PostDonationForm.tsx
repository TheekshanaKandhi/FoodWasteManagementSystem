import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Upload, MapPin, Clock, Utensils, X, ArrowRight, ArrowLeft } from "lucide-react";

interface FormData {
  title: string;
  description: string;
  quantity: string;
  servings: string;
  foodType: string;
  expiryDate: string;
  expiryTime: string;
  location: string;
  address: string;
  pickupInstructions: string;
  contactInfo: string;
  images: File[];
}

interface PostDonationFormProps {
  onSubmit?: (data: FormData) => void;
  onCancel?: () => void;
}

export default function PostDonationForm({ onSubmit, onCancel }: PostDonationFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    quantity: '',
    servings: '',
    foodType: '',
    expiryDate: '',
    expiryTime: '',
    location: '',
    address: '',
    pickupInstructions: '',
    contactInfo: '',
    images: []
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    console.log('Images uploaded:', files.length);
    setFormData(prev => ({ ...prev, images: [...prev.images, ...files] }));
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    console.log('Submitting donation:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmit?.(formData);
    }, 2000);
  };

  const handleDetectLocation = () => {
    console.log('Detecting location...');
    handleInputChange('location', 'Detecting...');
    // Simulate location detection
    setTimeout(() => {
      handleInputChange('location', 'Downtown Community Center');
      handleInputChange('address', '123 Main Street, Downtown, NY 10001');
    }, 1500);
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.title && formData.description && formData.foodType;
      case 2:
        return formData.quantity && formData.expiryDate && formData.expiryTime;
      case 3:
        return formData.location && formData.address;
      case 4:
        return formData.contactInfo;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Food Item Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Fresh Vegetable Box, Prepared Meals, Bakery Items"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                data-testid="input-title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe the food items, ingredients, preparation method, etc."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="min-h-[100px]"
                data-testid="textarea-description"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="foodType">Food Type *</Label>
              <Select value={formData.foodType} onValueChange={(value) => handleInputChange('foodType', value)}>
                <SelectTrigger data-testid="select-food-type">
                  <SelectValue placeholder="Select food type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vegetarian">Vegetarian</SelectItem>
                  <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                  <SelectItem value="vegan">Vegan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Upload Photos (Optional)</Label>
              <div className="flex items-center gap-4">
                <Button variant="outline" asChild data-testid="button-upload-images">
                  <label htmlFor="images" className="cursor-pointer">
                    <Upload className="h-4 w-4 mr-2" />
                    Add Photos
                    <input
                      id="images"
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                </Button>
                {formData.images.length > 0 && (
                  <span className="text-sm text-muted-foreground">
                    {formData.images.length} photo(s) uploaded
                  </span>
                )}
              </div>
              {formData.images.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.images.map((file, index) => (
                    <Badge key={index} variant="secondary" className="pr-1">
                      {file.name}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 ml-2"
                        onClick={() => removeImage(index)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity *</Label>
                <Input
                  id="quantity"
                  placeholder="e.g., 5 kg, 10 containers, 20 pieces"
                  value={formData.quantity}
                  onChange={(e) => handleInputChange('quantity', e.target.value)}
                  data-testid="input-quantity"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="servings">Estimated Servings</Label>
                <Input
                  id="servings"
                  placeholder="e.g., 10"
                  value={formData.servings}
                  onChange={(e) => handleInputChange('servings', e.target.value)}
                  data-testid="input-servings"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date *</Label>
                <Input
                  id="expiryDate"
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                  data-testid="input-expiry-date"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiryTime">Expiry Time *</Label>
                <Input
                  id="expiryTime"
                  type="time"
                  value={formData.expiryTime}
                  onChange={(e) => handleInputChange('expiryTime', e.target.value)}
                  data-testid="input-expiry-time"
                />
              </div>
            </div>

            <div className="bg-chart-2/10 border border-chart-2/20 rounded-md p-4">
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-chart-2 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-chart-2">Expiry Guidelines</p>
                  <p className="text-muted-foreground mt-1">
                    Set realistic expiry times. Items expiring within 2 hours will be marked as urgent.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Pickup Location *</Label>
              <div className="flex gap-2">
                <Input
                  id="location"
                  placeholder="e.g., Community Center, Restaurant Name"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  data-testid="input-location"
                />
                <Button variant="outline" onClick={handleDetectLocation} data-testid="button-detect-location">
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Full Address *</Label>
              <Textarea
                id="address"
                placeholder="Complete address with street, city, postal code"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                data-testid="textarea-address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pickupInstructions">Pickup Instructions</Label>
              <Textarea
                id="pickupInstructions"
                placeholder="Special instructions for pickup (parking, entrance, contact person, etc.)"
                value={formData.pickupInstructions}
                onChange={(e) => handleInputChange('pickupInstructions', e.target.value)}
                data-testid="textarea-pickup-instructions"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contactInfo">Contact Information *</Label>
              <Input
                id="contactInfo"
                placeholder="Phone number or email for coordination"
                value={formData.contactInfo}
                onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                data-testid="input-contact"
              />
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-md p-4">
              <h4 className="font-medium mb-3">Donation Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Item:</span>
                  <span>{formData.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantity:</span>
                  <span>{formData.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Food Type:</span>
                  <Badge variant="secondary" className="capitalize">
                    {formData.foodType}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expires:</span>
                  <span>{formData.expiryDate} at {formData.expiryTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span>{formData.location}</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Food Details';
      case 2: return 'Quantity & Timing';
      case 3: return 'Location & Pickup';
      case 4: return 'Contact & Review';
      default: return '';
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto" data-testid="card-donation-form">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Utensils className="h-5 w-5" />
            Post Food Donation
          </CardTitle>
          <Badge variant="outline" data-testid="badge-step">
            Step {currentStep} of {totalSteps}
          </Badge>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{getStepTitle()}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-form" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {renderStep()}

        <div className="flex justify-between pt-6 border-t">
          <div className="flex gap-2">
            {currentStep > 1 && (
              <Button variant="outline" onClick={handleBack} data-testid="button-back">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}
            {onCancel && (
              <Button variant="ghost" onClick={onCancel} data-testid="button-cancel">
                Cancel
              </Button>
            )}
          </div>

          <div className="flex gap-2">
            {currentStep < totalSteps ? (
              <Button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                data-testid="button-next"
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || !isStepValid(currentStep)}
                data-testid="button-submit"
              >
                {isSubmitting ? 'Posting...' : 'Post Donation'}
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}