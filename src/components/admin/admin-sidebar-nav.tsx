'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Map,
  Users,
  Bike,
  BrainCircuit,
  Settings,
  Receipt,
  Database,
} from 'lucide-react';

const menuItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/map', label: 'Live Map', icon: Map },
  { href: '/admin/renters', label: 'Renters', icon: Users },
  { href: '/admin/bikes', label: 'Bikes', icon: Bike },
  { href: '/admin/rentals', label: 'Rentals', icon: Receipt },
  { href: '/admin/optimize', label: 'Optimization AI', icon: BrainCircuit },
  { href: '/admin/database', label: 'Database', icon: Database },
];

export function AdminSidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} passHref>
              <SidebarMenuButton
                as="a"
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <div className='flex-grow' />
      <SidebarMenu>
        <SidebarMenuItem>
          <Link href="#" passHref>
              <SidebarMenuButton
                as="a"
                isActive={false}
                tooltip="Settings"
              >
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </Link>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
