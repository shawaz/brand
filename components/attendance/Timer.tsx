"use client";

import { Play, Square } from "lucide-react";
import { useAttendance } from "@/hooks/useAttendance";
import { cn } from "@/lib/utils";

export function Timer() {
  const { isClockedIn, clockIn, clockOut, elapsedTime, currentEarnings, hourlyRate } = useAttendance();

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 shadow-lg ring-1 ring-border">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Attendance</h2>
          <p className="text-sm text-muted-foreground">Track your active session</p>
        </div>
        <div className="text-right">
           <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Hourly Rate</div>
           <div className="text-xl font-mono font-bold text-foreground bg-accent/50 px-3 py-1 rounded-md inline-block">
             ${hourlyRate}/hr
           </div>
        </div>
      </div>

      <div className="py-10 flex flex-col items-center justify-center gap-6">
        <div className="relative">
          <div className={cn(
            "absolute -inset-4 rounded-full blur-xl opacity-20 transition-all duration-1000",
            isClockedIn ? "bg-emerald-500 animate-pulse" : "bg-transparent"
          )} />
          <div className={cn("font-mono text-7xl font-bold tracking-tight", isClockedIn ? "text-foreground" : "text-muted-foreground")}>
            {formatTime(elapsedTime)}
          </div>
        </div>
        
        <div className="h-8 flex items-center justify-center">
          {isClockedIn && (
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-lg font-medium bg-emerald-500/10 px-4 py-1 rounded-full border border-emerald-500/20">
               <span>EARNING:</span> 
               <span className="font-bold">${currentEarnings.toFixed(4)}</span>
            </div>
          )}
        </div>

        <button
          onClick={isClockedIn ? clockOut : clockIn}
          className={cn(
            "mt-2 flex items-center gap-3 rounded-full px-8 py-4 text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-xl",
            isClockedIn
              ? "bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20 hover:border-destructive/30 ring-1 ring-destructive/20"
              : "bg-primary text-primary-foreground hover:bg-primary/90 border-none ring-4 ring-primary/10 shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)]"
          )}
        >
          {isClockedIn ? (
            <>
              <Square className="h-5 w-5 fill-current" /> STOP SESSION
            </>
          ) : (
            <>
              <Play className="h-5 w-5 fill-current" /> START SESSION
            </>
          )}
        </button>
      </div>
    </div>
  );
}
