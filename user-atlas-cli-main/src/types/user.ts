export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'Admin' | 'User' | 'Manager';
  department: string;
  status: 'Active' | 'Inactive';
  joinDate: string;
  avatar?: string;
}

export interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'Admin' | 'User' | 'Manager';
  department: string;
  status: 'Active' | 'Inactive';
}