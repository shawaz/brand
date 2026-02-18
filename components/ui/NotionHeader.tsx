"use client";

import { useState } from "react";
import { useAttendance } from "@/hooks/useAttendance";
import { Play, Square, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrivy } from "@privy-io/react-auth";
import { useSolanaBalance } from "@/hooks/useSolanaBalance";

export function NotionHeader() {
  const { isClockedIn, clockIn, clockOut, elapsedTime, currentEarnings } = useAttendance();
  const { user } = usePrivy();
  const balance = useSolanaBalance();

  const [coverImage, setCoverImage] = useState("https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop");
  const [icon, setIcon] = useState("🌀");

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const changeCover = () => {
    // Rotating cover images for demo
    const covers = [
      "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485470733090-0aae377d37dc?q=80&w=2117&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
    ];
    const currentIdx = covers.indexOf(coverImage);
    setCoverImage(covers[(currentIdx + 1) % covers.length]);
  };

  const changeIcon = () => {
     const icons = ["🌀", "🚀", "💼", "🏢", "🦄"];
     const currentIdx = icons.indexOf(icon);
     setIcon(icons[(currentIdx + 1) % icons.length]);
  };

  return (
    <div className="relative mb-12 group">
      

      {/* Content Container */}
      <div className=" flex items-end justify-between">
        <div className="flex items-end gap-6">
           {/* Icon */}
           <div 
             onClick={changeIcon}
             className="group/icon cursor-pointer h-24 w-24 rounded-xl bg-card border-4 border-background flex items-center justify-center text-4xl shadow-2xl relative overflow-hidden"
           >
             <span>{icon}</span>
             <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover/icon:opacity-100 transition-opacity">
                <span className="text-[10px] text-muted-foreground">Change</span>
             </div>
           </div>
           
           {/* Title */}
           <div className="mb-2">
             <h1 className="text-4xl font-bold text-foreground tracking-tight">CODELUDE</h1>
             <div className="flex items-center gap-4 text-muted-foreground text-sm mt-1">
                <span>Franchise ERP System</span>
                {user?.wallet && (
                    <span className="flex items-center gap-1.5 bg-muted px-2 py-0.5 rounded text-xs text-foreground">
                        <Wallet className="h-3 w-3" />
                        {balance !== null ? `${balance.toFixed(2)} SOL` : "Loading..."}
                    </span>
                )}
             </div>
           </div>
        </div>

        {/* Action Button (Timer) */}
        <div className="mb-4 flex flex-col items-end gap-2">
           {isClockedIn && (
               <div className="text-right">
                   <div className="font-mono text-2xl font-bold text-white tabular-nums drop-shadow-md">
                       {formatTime(elapsedTime)}
                   </div>
                   <div className="text-xs font-mono text-emerald-400 font-medium">
                       EARNING: ${currentEarnings.toFixed(4)}
                   </div>
               </div>
           )}
           
           <button
             onClick={isClockedIn ? clockOut : clockIn}
             className={cn(
               "flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm shadow-lg transition-all transform active:scale-95",
               isClockedIn 
                 ? "bg-red-500 hover:bg-red-600 text-white shadow-red-500/20"
                 : "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black shadow-orange-500/20"
             )}
           >
             {isClockedIn ? (
               <>
                 <Square className="h-4 w-4 fill-current" /> STOP WORK
               </>
             ) : (
               <>
                 <Play className="h-4 w-4 fill-current" /> START WORK
               </>
             )}
           </button>
        </div>
      </div>
    </div>
  );
}
