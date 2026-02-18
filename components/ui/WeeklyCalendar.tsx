"use client";

import { useState } from "react";
import { format, startOfWeek, addDays, isSameDay, addWeeks, subWeeks } from "date-fns";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function WeeklyCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Set the start of the week to Sunday to match the screenshot
  const startDate = startOfWeek(currentDate, { weekStartsOn: 0 });

  const nextWeek = () => setCurrentDate(addWeeks(currentDate, 1));
  const prevWeek = () => setCurrentDate(subWeeks(currentDate, 1));
  const goToToday = () => setCurrentDate(new Date());

  // Generate the 7 days of the week
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(startDate, i));

  return (
    <div className="flex flex-col h-full bg-card text-foreground p-6 rounded-xl border border-border">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <div className="flex items-center gap-2">
          <button 
            className="flex items-center gap-1.5 px-3 py-1 text-sm font-medium text-muted-foreground bg-muted hover:bg-accent rounded transition-colors"
          >
            <CalendarIcon className="w-4 h-4" />
            <span>Manage in Calendar</span>
          </button>
          <div className="flex items-center gap-1 ml-2 text-sm text-muted-foreground">
            <button onClick={prevWeek} className="p-1 hover:bg-accent rounded">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={goToToday} className="px-2 hover:text-foreground transition-colors">
              Today
            </button>
            <button onClick={nextWeek} className="p-1 hover:bg-accent rounded">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 flex flex-col border-t border-l border-border">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-border">
          {weekDays.map((day) => (
            <div 
              key={day.toString()} 
              className="py-2 text-center text-sm font-medium text-muted-foreground uppercase border-r border-border"
            >
              {format(day, "EEE")}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 flex-1 min-h-[500px]"> 
          {weekDays.map((day) => {
            const isToday = isSameDay(day, new Date());
            return (
              <div 
                key={day.toString()} 
                className="relative p-2 border-r border-border hover:bg-accent/30 transition-colors group"
              >
                <div className="flex justify-end">
                   <span 
                     className={cn(
                       "flex items-center justify-center w-7 h-7 text-sm font-medium rounded-full",
                       isToday 
                         ? "bg-primary text-primary-foreground" 
                         : "text-muted-foreground group-hover:text-foreground"
                     )}
                   >
                     {format(day, "d")}
                   </span>
                </div>
                {/* Content Placeholder */}
                <div className="mt-2 space-y-1">
                   {/* Example event for demo */}
                   {isToday && (
                      <div className="text-xs p-1.5 rounded bg-blue-500/20 text-blue-200 border border-blue-500/30 truncate">
                        Team Meeting
                      </div>
                   )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
