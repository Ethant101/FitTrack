'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Logo } from '@/components/logo';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Dumbbell, 
  LineChart,
  User,
  Settings,
  BrainCircuit
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';

const links = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/log-workout', label: 'Log Workout', icon: ClipboardList },
  { href: '/routines', label: 'Routines', icon: Dumbbell },
  { href: '/progress', label: 'Progress', icon: LineChart },
  { href: '/coach', label: 'AI Coach', icon: BrainCircuit },
];

/**
 * Renders the main sidebar navigation menu.
 */
export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo />
          <span className="text-lg font-semibold text-primary">FitTrack</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href}>
                <SidebarMenuButton
                  isActive={pathname === link.href}
                  tooltip={link.label}
                  asChild={false} 
                >
                  <link.icon />
                  <span>{link.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <Separator className="my-2" />
        <div className="flex items-center gap-3 p-2 rounded-lg transition-colors">
            <Avatar className="h-10 w-10">
                <AvatarImage src="https://picsum.photos/seed/user/100/100" alt="User Avatar" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
                <p className="font-medium truncate">User</p>
                <p className="text-xs text-muted-foreground truncate">user@example.com</p>
            </div>
             <Button variant="ghost" size="icon" className="shrink-0">
                <Settings className="h-5 w-5" />
            </Button>
        </div>
      </SidebarFooter>
    </>
  );
}
