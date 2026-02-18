"use client";

import { cn } from "@/lib/utils";
import { 
  Calendar, 
  User, 
  Building2, 
  FileText,
  MoreHorizontal
} from "lucide-react";

interface TaskCardProps {
  title: string;
  project: string;
  assignee: string;
  assigneeAvatar?: string;
  department?: string;
  date: string;
  status: "Planning" | "Started" | "Active" | "On Hold" | "Done";
  className?: string;
}

export function TaskCard({ 
  title, 
  project, 
  assignee, 
  assigneeAvatar, 
  department, 
  date, 
  status,
  className 
}: TaskCardProps) {
  
  // Status color mapping for the small dot indicator if needed, 
  // though the column header usually carries the color.
  // We can use this for the tag or border if desired.
  const statusColors = {
    Planning: "bg-zinc-500",
    Started: "bg-orange-500",
    Active: "bg-blue-500",
    "On Hold": "bg-yellow-500",
    Done: "bg-emerald-500",
  };

  return (
    <div className={cn(
      "group relative flex flex-col gap-3 p-4 rounded-xl bg-card hover:bg-accent/50 border border-border transition-all cursor-pointer shadow-sm",
      className
    )}>
      {/* Title */}
      <h3 className="text-sm font-medium text-foreground leading-tight">
        {title}
      </h3>

      {/* Metadata */}
      <div className="flex flex-col gap-2">
        
        {/* Project */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Building2 className="w-3.5 h-3.5" />
          <span>{project}</span>
        </div>

        {/* Assignee */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {assigneeAvatar ? (
            <img src={assigneeAvatar} alt={assignee} className="w-3.5 h-3.5 rounded-full object-cover" />
          ) : (
            <User className="w-3.5 h-3.5" />
          )}
          <span>{assignee}</span>
        </div>

        {/* Department (Optional) */}
        {department && (
           <div className="flex items-center gap-2 text-xs text-muted-foreground">
             <div className="w-3.5 flex justify-center">
                <div className="w-1.5 h-1.5 rounded-sm bg-purple-500/50" /> 
             </div>
             <span>{department}</span>
           </div>
        )}

        {/* Date */}
        <div className="mt-1 text-[10px] text-muted-foreground font-mono">
          {date}
        </div>

      </div>

      {/* Hover Actions (Optional) */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1 rounded hover:bg-accent text-muted-foreground">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
