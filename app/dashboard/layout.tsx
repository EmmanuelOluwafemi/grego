import { AppSidebar } from "@/components/features/dashboard";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React, { PropsWithChildren } from "react";

const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main>
        <div className="flex items-center justify-between h-14 px-4 bg-card border-b">
          <SidebarTrigger />
        </div>

        <div className="h-[calc(100dvh-3.5rem)] overflow-y-auto">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
