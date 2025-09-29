import Layout from '@/components/Layout';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Link } from 'react-router-dom';
import { Users, Plus, BarChart3 } from 'lucide-react';

const Index = () => {
  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center space-y-8 max-w-3xl mx-auto px-4">
          {/* Hero Section */}
          <div className="space-y-4">
            <div className="w-20 h-20 mx-auto bg-gradient-hero rounded-full flex items-center justify-center mb-6">
              <Users className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              User Management
              <span className="block text-primary">System</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A modern, responsive user management system with CRUD operations, search, 
              and CSV export capabilities. Built with React and beautiful UI components.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
            <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-hover transition-all duration-300">
              <Users className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">User Management</h3>
              <p className="text-muted-foreground text-sm">
                Complete CRUD operations with validation and real-time updates
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-hover transition-all duration-300">
              <BarChart3 className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Advanced Search</h3>
              <p className="text-muted-foreground text-sm">
                Filter and search users by multiple criteria with instant results
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-card hover:shadow-hover transition-all duration-300">
              <Plus className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Export Data</h3>
              <p className="text-muted-foreground text-sm">
                Export user data to CSV with custom filtering options
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link to="/users">
              <EnhancedButton variant="gradient" size="lg" className="w-full sm:w-auto">
                <Users size={20} />
                View All Users
              </EnhancedButton>
            </Link>
            <Link to="/users/new">
              <EnhancedButton variant="outline" size="lg" className="w-full sm:w-auto">
                <Plus size={20} />
                Add New User
              </EnhancedButton>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
