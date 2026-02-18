"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  Building2, 
  Settings, 
  Users, 
  Wallet, 
  Megaphone, 
  ShoppingBag, 
  Code, 
  LifeBuoy,
  Search,
  Menu,
  Bell,
  MoreHorizontal
} from "lucide-react";
import { usePrivy } from "@privy-io/react-auth";
import { ModeToggle } from "@/components/mode-toggle";

const navItems = [
  { name: "Dashboard", href: "/", icon: Building2 },
  { name: "Operations", href: "/operations", icon: Settings },
  { name: "People", href: "/people", icon: Users },
  { name: "Finance", href: "/finance", icon: Wallet },
  { name: "Marketing", href: "/marketing", icon: Megaphone },
  { name: "Sales", href: "/sales", icon: ShoppingBag },
  { name: "Software", href: "/software", icon: Code },
  { name: "Support", href: "/support", icon: LifeBuoy },
];

export function TopNav() {
  const pathname = usePathname();
  const { user, logout } = usePrivy();

  return (
    <div className="sticky top-0 z-50 flex h-12 w-full items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-md">
      {/* Left: Breadcrumbs / Title */}
      <div className="flex items-center gap-3">
         <div className="flex items-center gap-2 text-sm text-muted-foreground hover:bg-accent/50 px-2 py-1 rounded cursor-pointer transition-colors">
            <div className="flex items-center justify-center p-0.5 bg-indigo-500 rounded text-[10px] text-white font-bold h-4 w-4">
                F
            </div>
            <span className="font-medium text-foreground">Franchiseen</span>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{navItems.find(i => i.href === pathname)?.name || "Dashboard"}</span>
         </div>
      </div>

      {/* Center: Placeholder for Search or specialized tools */}
      <div className="hidden md:flex items-center gap-1">
         
      </div>

      {/* Right: Actions & User */}
      <div className="flex items-center gap-2">
         <button className="p-1 text-muted-foreground hover:bg-accent rounded hover:text-foreground transition-colors">
            <Search className="h-4 w-4" />
         </button>
         <button className="p-1 text-muted-foreground hover:bg-accent rounded hover:text-foreground transition-colors">
            <Bell className="h-4 w-4" />
         </button>
         
         <div className="ml-1">
           <ModeToggle />
         </div>
         
         <div className="ml-2 flex items-center gap-2 text-xs">
            {user ? (
                <div className="flex items-center gap-2 hover:bg-accent p-1 rounded cursor-pointer" onClick={logout}>
                   <div className="h-5 w-5 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold">
                      {user.email?.address?.substring(0, 2).toUpperCase() || "U"}
                   </div>
                </div>
            ) : (
                <div className="h-5 w-5 bg-muted rounded-full animate-pulse" />
            )}
            <MoreHorizontal className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer" />
         </div>
      </div>
    </div>
  );
}
