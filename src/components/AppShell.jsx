import React, { useState } from 'react';
import { 
  BarChart3, 
  Flask, 
  BookOpen, 
  Database, 
  Menu, 
  X,
  Bell,
  Settings,
  User
} from 'lucide-react';

const AppShell = ({ children, currentPage, onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'experiments', name: 'Experiments', icon: Flask },
    { id: 'playbooks', name: 'Playbooks', icon: BookOpen },
    { id: 'connectors', name: 'Data Connectors', icon: Database },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden bg-black bg-opacity-50"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0
      `}>
        <div className="flex items-center justify-between h-16 px-lg border-b border-border">
          <h1 className="text-xl font-bold text-text-primary">GrowthNavigator AI</h1>
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="mt-xxl px-md">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center px-md py-md rounded-md text-left mb-sm transition-colors duration-150
                  ${currentPage === item.id 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                  }
                `}
              >
                <Icon className="h-5 w-5 mr-md" />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <header className="bg-surface border-b border-border h-16 flex items-center justify-between px-lg">
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex items-center space-x-lg">
            <button className="p-sm hover:bg-gray-100 rounded-md">
              <Bell className="h-5 w-5" />
            </button>
            <button className="p-sm hover:bg-gray-100 rounded-md">
              <Settings className="h-5 w-5" />
            </button>
            <button className="p-sm hover:bg-gray-100 rounded-md">
              <User className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="p-lg">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;