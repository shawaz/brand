import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  icon: LucideIcon;
  colorClass: string;
  items?: { 
    name: string; 
    href: string; 
    icon?: LucideIcon;
    onClick?: () => void; // Optional click handler
  }[];
  activeTab?: string; // Name of the currently active tab
}

export function SectionHeader({ title, icon: Icon, colorClass, items = [], activeTab }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 mb-4">
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <Icon className={cn("h-5 w-5", colorClass)} />
        <h2 className={cn("text-lg font-bold", colorClass)}>{title}</h2>
      </div>
      
      {items.length > 0 && (
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
           {items.map((item, idx) => {
             const Icon = item.icon;
             const isActive = activeTab === item.name;

             // If onClick is provided, use a button. Otherwise, use a Link.
             if (item.onClick) {
               return (
                 <button 
                   key={idx} 
                   onClick={item.onClick}
                   className={cn(
                     "flex items-center gap-1.5 transition-colors",
                     isActive ? "text-foreground font-medium border-b-2 border-foreground pb-0.5" : "hover:text-foreground"
                   )}
                 >
                    {Icon && <Icon className="h-4 w-4" />}
                    <span>{item.name}</span>
                 </button>
               );
             }

             return (
               <Link 
                 key={idx} 
                 href={item.href}
                 className={cn(
                   "flex items-center gap-1.5 transition-colors",
                   isActive ? "text-foreground font-medium border-b-2 border-foreground pb-0.5" : "hover:text-foreground"
                 )}
               >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.name}</span>
               </Link>
             );
           })}
        </div>
      )}
    </div>
  );
}

