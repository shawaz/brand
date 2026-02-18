"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Settings,
  Users,
  DollarSign,
  Megaphone,
  ShoppingBag,
  Code,
  LifeBuoy,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Operations", href: "/operations", icon: Settings },
  { name: "People", href: "/people", icon: Users },
  { name: "Finance", href: "/finance", icon: DollarSign },
  { name: "Marketing", href: "/marketing", icon: Megaphone },
  { name: "Sales", href: "/sales", icon: ShoppingBag },
  { name: "Software", href: "/software", icon: Code },
  { name: "Support", href: "/support", icon: LifeBuoy },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col gap-y-5 overflow-y-auto border-r border-border bg-card px-6 pb-4">
      <div className="flex h-16 shrink-0 items-center">
        <h1 className="text-xl font-bold tracking-tight text-foreground">Brand ERP</h1>
      </div>
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      item.href === pathname
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                      "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
                    )}
                  >
                    <item.icon
                      className="h-6 w-6 shrink-0"
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li className="mt-auto">
            {/* User profile or settings link could go here */}
             <div className="flex items-center gap-x-4 bg-accent/50 p-3 rounded-lg border border-border">
                <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white">
                  U
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-foreground">Logged In User</span>
                  <span className="text-[10px] text-muted-foreground">View Profile</span>
                </div>
             </div>
          </li>
        </ul>
      </nav>
    </div>
  );
}
