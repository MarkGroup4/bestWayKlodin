'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Home,
  ShoppingBag,
  Palette,
  Package,
  Users,
  BarChart3,
  Clock,
  Settings,
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  roles: string[];
}

const navItems: NavItem[] = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    roles: ['client', 'admin', 'tailor'],
  },
  {
    name: 'Orders',
    href: '/orders',
    icon: ShoppingBag,
    roles: ['client', 'admin', 'tailor'],
  },
  {
    name: 'Designs',
    href: '/designs',
    icon: Palette,
    roles: ['client', 'admin'],
  },
  {
    name: 'Materials',
    href: '/materials',
    icon: Package,
    roles: ['client', 'admin', 'tailor'],
  },
  {
    name: 'Order Tracking',
    href: '/tracking',
    icon: Clock,
    roles: ['client'],
  },
  {
    name: 'Users',
    href: '/users',
    icon: Users,
    roles: ['admin'],
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    roles: ['admin'],
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['client', 'admin', 'tailor'],
  },
];

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const filteredNavItems = navItems.filter((item) => item.roles.includes(user.role));

  return (
    <div className="bg-white border-r border-gray-200 w-64 min-h-screen">
      <div className="p-4">
        <nav className="space-y-1">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;