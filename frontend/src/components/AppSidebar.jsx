import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';
import {
  LayoutDashboard,
  Compass,
  Megaphone,
  Wallet,
  Link2,
  User,
  Settings,
  ChevronLeft,
} from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Explore', href: '/explore', icon: Compass },
  { name: 'My Campaigns', href: '/campaigns', icon: Megaphone },
  { name: 'Wallet', href: '/wallet', icon: Wallet },
  { name: 'Accounts', href: '/accounts', icon: Link2 },
  { name: 'Profile', href: '/profile', icon: User },
  { name: 'Settings', href: '/settings', icon: Settings },
];

const AppSidebar = ({ isOpen }) => {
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
            <span className="text-xl font-bold text-gradient-primary">CreatorPulse</span>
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

      {/* Bottom Section */}
      {isOpen && (
        <div className="p-4 border-t border-border">
          <div className="glass-card p-4 rounded-lg">
            <h4 className="font-semibold text-sm mb-1">Need Help?</h4>
            <p className="text-xs text-muted-foreground mb-3">
              Check out our documentation and tutorials
            </p>
            <Button size="sm" variant="outline" className="w-full">
              Learn More
            </Button>
          </div>
        </div>
      )}
    </aside>
  );
};

export default AppSidebar;