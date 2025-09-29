import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Mail, Phone, Calendar, Building, User as UserIcon, Shield } from 'lucide-react';
import Layout from '@/components/Layout';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { mockUsers } from '@/data/mockUsers';
import { useToast } from '@/hooks/use-toast';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const user = mockUsers.find(u => u.id === id);

  if (!user) {
    return (
      <Layout title="User Not Found">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">User Not Found</h2>
          <p className="text-muted-foreground mb-6">The user you're looking for doesn't exist.</p>
          <Link to="/users">
            <EnhancedButton variant="gradient">
              <ArrowLeft size={16} />
              Back to Users
            </EnhancedButton>
          </Link>
        </div>
      </Layout>
    );
  }

  const handleDelete = () => {
    // In a real app, this would show a confirmation dialog and make an API call
    toast({
      title: "User Deleted",
      description: "User has been successfully deleted.",
      variant: "destructive",
    });
    navigate('/users');
  };

  const getStatusColor = (status: string) => {
    return status === 'Active' ? 'default' : 'secondary';
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'Admin': return Shield;
      case 'Manager': return Building;
      default: return UserIcon;
    }
  };

  const RoleIcon = getRoleIcon(user.role);

  return (
    <Layout title="User Details">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Link to="/users">
              <EnhancedButton variant="ghost" size="sm">
                <ArrowLeft size={16} />
                Back to Users
              </EnhancedButton>
            </Link>
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to={`/users/${user.id}/edit`}>
              <EnhancedButton variant="outline">
                <Edit size={16} />
                Edit User
              </EnhancedButton>
            </Link>
            <EnhancedButton 
              variant="destructive" 
              onClick={handleDelete}
            >
              <Trash2 size={16} />
              Delete
            </EnhancedButton>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Profile Card */}
          <div className="lg:col-span-2">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserIcon size={20} />
                  Profile Information
                </CardTitle>
                <CardDescription>
                  Detailed information about this user
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Personal Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">First Name</p>
                      <p className="text-foreground font-medium">{user.firstName}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Last Name</p>
                      <p className="text-foreground font-medium">{user.lastName}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Contact Details</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email Address</p>
                        <a 
                          href={`mailto:${user.email}`}
                          className="text-primary hover:underline font-medium"
                        >
                          {user.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Phone Number</p>
                        <a 
                          href={`tel:${user.phone}`}
                          className="text-primary hover:underline font-medium"
                        >
                          {user.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Work Information */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Work Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Department</p>
                      <div className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-muted-foreground" />
                        <p className="text-foreground font-medium">{user.department}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Join Date</p>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <p className="text-foreground font-medium">
                          {new Date(user.joinDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Status & Role Card */}
          <div className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Status & Role</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center">
                    <RoleIcon className="h-8 w-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-sm">
                      {user.role}
                    </Badge>
                    <Badge variant={getStatusColor(user.status)} className="ml-2">
                      {user.status}
                    </Badge>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">User ID</span>
                    <span className="text-sm font-mono">{user.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Department</span>
                    <span className="text-sm">{user.department}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Member Since</span>
                    <span className="text-sm">
                      {new Date(user.joinDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <EnhancedButton variant="outline" className="w-full justify-start">
                  <Mail size={16} />
                  Send Email
                </EnhancedButton>
                <EnhancedButton variant="outline" className="w-full justify-start">
                  <Phone size={16} />
                  Call User
                </EnhancedButton>
                <Link to={`/users/${user.id}/edit`} className="block">
                  <EnhancedButton variant="secondary" className="w-full justify-start">
                    <Edit size={16} />
                    Edit Profile
                  </EnhancedButton>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UserDetails;