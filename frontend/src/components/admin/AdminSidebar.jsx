import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import {
  LayoutDashboard,
  Users,
  Megaphone,
  FileText,
  DollarSign,
  BarChart3,
  HelpCircle,
  Settings,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Campaigns', href: '/admin/campaigns', icon: Megaphone },
  { name: 'Submissions', href: '/admin/submissions', icon: FileText },
  { name: 'Payouts', href: '/admin/payouts', icon: DollarSign },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { name: 'Support', href: '/admin/support', icon: HelpCircle },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

const AdminSidebar = ({ isOpen }) => {
  return (
    <aside
      className={cn(
        'w-64 border-r border-border bg-card flex flex-col transition-all duration-300 ease-in-out',
        !isOpen && 'w-0 lg:w-16'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border">
        {isOpen ? (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">CP</span>
            </div>
            <div>
              <span className="text-xl font-bold text-gradient-primary">CreatorPulse</span>
              <p className="text-xs text-muted-foreground">Admin Panel</p>
            </div>
          </div>
        ) : (
          <div className="h-8 w-8 mx-auto rounded-lg gradient-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">CP</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar py-4">
        <div className="space-y-1 px-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth',
                  'hover:bg-muted',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )
              }
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {isOpen && <span>{item.name}</span>}
            </NavLink>
          ))}
        </div>
      </nav>
    </aside>
  );
};

export default AdminSidebar;