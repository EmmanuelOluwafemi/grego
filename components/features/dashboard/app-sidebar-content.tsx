"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarContent,
  SidebarGroup,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { HugeiconsIcon } from "@hugeicons/react";
import { HomeIcon, SourceCodeSquareIcon } from "@hugeicons/core-free-icons";

type SidebarItem = {
  label: string;
  icon: React.ReactNode;
  href: string;
};

const sidebarItems: SidebarItem[] = [
  {
    label: "Home",
    icon: <HugeiconsIcon icon={HomeIcon} />,
    href: "/dashboard",
  },
  {
    label: "Code Review Agent",
    icon: <HugeiconsIcon icon={SourceCodeSquareIcon} />,
    href: "/dashboard/code-review",
  },
];

export const AppSidebarContent = () => {
  const pathname = usePathname();

  return (
    <SidebarContent>
      <SidebarGroup className="gap-2">
        {sidebarItems.map((item) => {
          // Improved active state logic: exact match or nested route (but not for root dashboard)
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" &&
              pathname?.startsWith(item.href + "/"));

          return (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                isActive={isActive}
                render={<Link href={item.href} aria-label={item.label} />}
              >
                <span aria-hidden="true">{item.icon}</span>
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarGroup>
    </SidebarContent>
  );
};
