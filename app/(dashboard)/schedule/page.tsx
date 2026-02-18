"use client";

import { NotionHeader } from "@/components/ui/NotionHeader";
import { WeeklyCalendar } from "@/components/ui/WeeklyCalendar";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function SchedulePage() {
  return (
    <div className="max-w-7xl mx-auto pb-20">
      <NotionHeader />
      
      {/* Breadcrumb-like navigation */}
      <div className="px-6 md:px-12 lg:px-0 mt-6 mb-4 flex items-center text-sm text-zinc-500">
        <Link href="/" className="hover:text-zinc-300 transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4 mx-1" />
        <span className="text-white font-medium">Schedule</span>
      </div>

      <div className="px-4 md:px-8 lg:px-0">
         <WeeklyCalendar />
      </div>
    </div>
  );
}
