import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <div className="space-y-8">
      {/* Default (not logged in) */}
      <div>
        <h3 className="text-lg font-medium mb-4">Not Logged In</h3>
        <HeroSection />
      </div>
      
      {/* Donor view */}
      <div>
        <h3 className="text-lg font-medium mb-4">Donor View</h3>
        <HeroSection userRole="donor" />
      </div>
      
      {/* Recipient view */}
      <div>
        <h3 className="text-lg font-medium mb-4">Recipient View</h3>
        <HeroSection userRole="recipient" />
      </div>
      
      {/* Admin view */}
      <div>
        <h3 className="text-lg font-medium mb-4">Admin View</h3>
        <HeroSection userRole="admin" />
      </div>
    </div>
  );
}