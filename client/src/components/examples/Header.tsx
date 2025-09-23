import Header from '../Header';

export default function HeaderExample() {
  return (
    <div className="space-y-8">
      {/* Logged out state */}
      <div>
        <h3 className="text-lg font-medium mb-4">Not Logged In</h3>
        <Header />
      </div>
      
      {/* Donor user */}
      <div>
        <h3 className="text-lg font-medium mb-4">Donor User</h3>
        <Header userRole="donor" userName="John Doe" notifications={3} />
      </div>
      
      {/* Recipient user */}
      <div>
        <h3 className="text-lg font-medium mb-4">Recipient User</h3>
        <Header userRole="recipient" userName="Sarah Wilson" notifications={1} />
      </div>
      
      {/* Admin user */}
      <div>
        <h3 className="text-lg font-medium mb-4">Admin User</h3>
        <Header userRole="admin" userName="Mike Admin" notifications={5} />
      </div>
    </div>
  );
}