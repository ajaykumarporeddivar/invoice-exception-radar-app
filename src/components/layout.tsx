import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { Home, Settings, Package, Users, BarChart, BellRing, ChevronRight, Menu } from 'lucide-react';
import { DEMO_USER } from '@/lib/data';
import { Avatar, Badge, Button, Separator } from '@/components/ui';
import { cn } from '@/lib/utils'; // Using cn from lib/utils

// AppHeader for the main content area
interface AppHeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function AppHeader({ title, subtitle, children }: AppHeaderProps) {
  return (
    <header className="px-6 py-4 border-b border-zinc-200 bg-white sticky top-0 z-30 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-zinc-600 text-sm mt-1">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        {children}
      </div>
    </header>
  );
}

// AppSidebar for global navigation
interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: number;
  disabled?: boolean;
}

interface AppSidebarProps {
  items: NavItem[];
  projectName: string;
}

export function AppSidebar({ items, projectName }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) => {
    // Special handling for dashboard home
    if (href === '/dashboard/dashboard' && pathname === '/dashboard') {
      return true;
    }
    // For other items, check if the current path starts with the href
    return pathname.startsWith(href);
  };

  return (
    <aside className="hidden md:flex flex-col w-64 bg-zinc-900 text-zinc-100 p-4 border-r border-zinc-800 shrink-0">
      <div className="flex items-center gap-2 mb-6 px-2">
        <Image src="/logo.svg" alt="Logo" width={24} height={24} className="h-6 w-6" />
        <span className="text-lg font-bold tracking-tight">{projectName}</span>
      </div>

      <nav className="flex-1 space-y-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white',
              isActive(item.href) && 'bg-zinc-800 text-white',
              item.disabled && 'opacity-50 cursor-not-allowed hover:bg-zinc-900 hover:text-zinc-300'
            )}
            aria-disabled={item.disabled}
            onClick={(e) => item.disabled && e.preventDefault()}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge && (
              <Badge variant="secondary" className="ml-auto">
                {item.badge}
              </Badge>
            )}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-zinc-800">
        <Link
          href="/dashboard/settings"
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white',
            isActive('/dashboard/settings') && 'bg-zinc-800 text-white'
          )}
        >
          <Settings size={16} />
          <span>Settings</span>
        </Link>
        <div className="flex items-center gap-3 mt-4 px-3 py-2">
          <Avatar className="h-8 w-8 text-sm">{DEMO_USER.avatar}</Avatar>
          <div className="flex-1">
            <div className="text-zinc-100 font-medium">{DEMO_USER.name}</div>
            <div className="text-zinc-400 text-xs">{DEMO_USER.role}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

// DemoBanner as used in the root layout (simplified for consistency)
export function DemoBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center">
      <span className="flex items-center gap-2">
        <span className="text-amber-300">⚡</span>
        Demo Mode — Invoice Exception Radar
      </span>
      <Link href="#" className="text-emerald-400 hover:underline">
        Unlock full roadmap <ChevronRight size={12} />
      </Link>
    </div>
  );
}