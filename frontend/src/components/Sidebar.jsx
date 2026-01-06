import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';
import {
  LayoutDashboard,
  Users,
  Target,
  TrendingUp,
  Percent,
  Package,
  Megaphone,
  FolderKanban,
  BarChart3,
  ClipboardList,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [expandedMenus, setExpandedMenus] = useState({});

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/customers', icon: Users, label: 'Customers', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/leads', icon: Target, label: 'Leads', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/sales', icon: TrendingUp, label: 'Sales', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/commissions', icon: Percent, label: 'Commissions', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/inventory', icon: Package, label: 'Inventory', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/marketing', icon: Megaphone, label: 'Marketing', roles: ['super_admin', 'admin', 'manager'] },
    { path: '/projects', icon: FolderKanban, label: 'Projects', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/reports', icon: BarChart3, label: 'Reports', roles: ['super_admin', 'admin', 'manager'] },
    { path: '/staff-reports', icon: ClipboardList, label: 'Staff Reports', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/notifications', icon: Bell, label: 'Notifications', roles: ['super_admin', 'admin', 'manager', 'staff'] },
    { path: '/settings', icon: Settings, label: 'Settings', roles: ['super_admin', 'admin'] }
  ];

  const visibleMenuItems = menuItems.filter(item => item.roles.includes(user?.role));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-10 left-0 h-full bg-gray-900 text-white w-64 z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static
      `}>

        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">VP</span>
            </div>
            <div>
              <div className="font-bold text-sm">Vapi Plastics</div>
              <div className="text-xs text-gray-400">CRM System</div>
            </div>
          </div>
          <button 
            className="lg:hidden p-2 hover:bg-gray-800 rounded"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="h-screen flex-1 overflow overflow-y-auto p-4 space-y-1 pb-[140px]">
          {visibleMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-lg
                  transition-all duration-200
                  ${isActive(item.path) 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }
                `}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="sticky bg-gray-900 bottom-0 p-4 border-t border-gray-800">
          <Button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white"
          >
            <LogOut size={18} className="mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;