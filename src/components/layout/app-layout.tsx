import React from 'react';
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarRail, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from './sidebar-nav';

/**
 * The main layout for the application, including the sidebar and main content area.
 * @param {object} props - The props for the component.
 * @param {React.ReactNode} props.children - The child components to render within the layout.
 * @returns {JSX.Element} The application layout component.
 */
export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar collapsible="icon">
          <SidebarNav />
        </Sidebar>
        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
            <SidebarTrigger />
            <h1 className="text-lg font-semibold">FitTrack</h1>
          </header>
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
