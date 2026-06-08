import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AdminUser {
  id: string;
  username: string;
  role: 'admin';
}

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  restaurantName: string;
  createdAt: string;
  isActive: boolean;
}

interface AdminContextType {
  isAdminLoggedIn: boolean;
  adminUser: AdminUser | null;
  customers: Customer[];
  loginAdmin: (username: string, password: string) => boolean;
  logoutAdmin: () => void;
  addCustomer: (customerData: Omit<Customer, 'id' | 'createdAt' | 'isActive'>) => void;
  updateCustomer: (id: string, customerData: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  toggleCustomerStatus: (id: string) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Admin bilgileri - environment variable'lardan güvenli bir şekilde alınır
const ADMIN_CREDENTIALS = {
  username: process.env.REACT_APP_ADMIN_USERNAME || 'admin',
  password: process.env.REACT_APP_ADMIN_PASSWORD || 'default-password-change-this'
};

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);

  const loginAdmin = (username: string, password: string): boolean => {
    // Güvenlik kontrolü
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const admin: AdminUser = {
        id: 'admin-001',
        username: 'admin',
        role: 'admin'
      };
      
      setAdminUser(admin);
      setIsAdminLoggedIn(true);
      
      // Session storage'a güvenli şekilde kaydet
      sessionStorage.setItem('admin_session', btoa(JSON.stringify({
        id: admin.id,
        timestamp: Date.now(),
        role: 'admin'
      })));
      
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setAdminUser(null);
    sessionStorage.removeItem('admin_session');
  };

  const addCustomer = (customerData: Omit<Customer, 'id' | 'createdAt' | 'isActive'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: `customer-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isActive: true
    };
    
    setCustomers(prev => [...prev, newCustomer]);
  };

  const updateCustomer = (id: string, customerData: Partial<Customer>) => {
    setCustomers(prev => prev.map(customer => 
      customer.id === id ? { ...customer, ...customerData } : customer
    ));
  };

  const deleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(customer => customer.id !== id));
  };

  const toggleCustomerStatus = (id: string) => {
    setCustomers(prev => prev.map(customer =>
      customer.id === id ? { ...customer, isActive: !customer.isActive } : customer
    ));
  };

  const value: AdminContextType = {
    isAdminLoggedIn,
    adminUser,
    customers,
    loginAdmin,
    logoutAdmin,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    toggleCustomerStatus
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = (): AdminContextType => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export default AdminContext;
