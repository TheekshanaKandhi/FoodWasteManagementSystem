import DashboardCard from '../DashboardCard';
import { Utensils, Users, MapPin, Heart, AlertTriangle, Package } from 'lucide-react';

export default function DashboardCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {/* Basic Stats Cards */}
      <DashboardCard
        title="Total Donations"
        value="156"
        description="Food items posted this month"
        trend={{
          value: 12,
          direction: 'up',
          label: 'from last month'
        }}
        icon={<Package className="h-4 w-4" />}
        variant="success"
        actions={{
          primary: {
            label: 'Add New',
            onClick: () => console.log('Add donation clicked')
          },
          secondary: {
            label: 'View All',
            onClick: () => console.log('View donations clicked')
          }
        }}
      />

      <DashboardCard
        title="Meals Served"
        value="2,847"
        description="People fed through your donations"
        trend={{
          value: 8,
          direction: 'up',
          label: 'this week'
        }}
        icon={<Utensils className="h-4 w-4" />}
        variant="info"
        actions={{
          primary: {
            label: 'View Impact',
            onClick: () => console.log('View impact clicked')
          }
        }}
      />

      <DashboardCard
        title="Active Claims"
        value="12"
        description="Items currently being processed"
        icon={<Users className="h-4 w-4" />}
        actions={{
          primary: {
            label: 'Manage',
            onClick: () => console.log('Manage claims clicked')
          },
          secondary: {
            label: 'View Details',
            onClick: () => console.log('View details clicked')
          }
        }}
      />

      {/* Progress Card */}
      <DashboardCard
        title="Monthly Goal"
        value="184 / 250"
        description="Donations target for this month"
        progress={{
          value: 184,
          max: 250,
          label: 'Donations completed'
        }}
        icon={<Heart className="h-4 w-4" />}
        variant="success"
        actions={{
          primary: {
            label: 'Donate Now',
            onClick: () => console.log('Donate now clicked')
          }
        }}
      />

      {/* Warning Card */}
      <DashboardCard
        title="Urgent Items"
        value="5"
        description="Items expiring in next 2 hours"
        trend={{
          value: -3,
          direction: 'down',
          label: 'from yesterday'
        }}
        icon={<AlertTriangle className="h-4 w-4" />}
        variant="warning"
        actions={{
          primary: {
            label: 'View Urgent',
            onClick: () => console.log('View urgent clicked')
          }
        }}
      />

      {/* Location Card */}
      <DashboardCard
        title="Coverage Area"
        value="15.2 km²"
        description="Service radius from your location"
        icon={<MapPin className="h-4 w-4" />}
        actions={{
          secondary: {
            label: 'Expand Area',
            onClick: () => console.log('Expand area clicked')
          }
        }}
      />
    </div>
  );
}