import React from "react";

import {
  Sidebar,
  SidebarHeader,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { AppSidebarContent } from "./app-sidebar-content";

export const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-4 border-b">
        <Image
          src="/asset/image/grego-logo.svg"
          alt="Grego Logo"
          width={75}
          height={22}
        />
      </SidebarHeader>

      <AppSidebarContent />
    </Sidebar>
  );
};
