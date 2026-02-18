"use client";

import { TaskCard } from "./TaskCard";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data Types
type TaskStatus = "Planning" | "Started" | "Active" | "On Hold" | "Done";

interface Task {
  id: string;
  title: string;
  project: string;
  assignee: string;
  assigneeAvatar?: string;
  department?: string; // e.g., Finance, Administration
  date: string;
  status: TaskStatus;
}

// Columns definition with colors
const columns: { id: TaskStatus; label: string; color: string }[] = [
  { id: "Planning", label: "Planning", color: "bg-zinc-500" },
  { id: "Started", label: "Started", color: "bg-orange-600" },
  { id: "Active", label: "Active", color: "bg-blue-500" },
  { id: "On Hold", label: "On Hold", color: "bg-yellow-600" },
  { id: "Done", label: "Done 🙌", color: "bg-emerald-600" },
];

const mockTasks: Task[] = [
  // Planning
  {
    id: "1",
    title: "Business Plan - 2025",
    project: "SHARIF-HQ",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    department: "Finance",
    date: "15/12/2024 11:24 PM",
    status: "Planning"
  },
  {
    id: "2",
    title: "India Market Survey",
    project: "Franchiseen-03",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    department: "MSSS",
    date: "25/12/2024 3:57 PM",
    status: "Planning"
  },
   {
    id: "3",
    title: "Recruitment",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    date: "22/05/2025 12:25 AM",
    status: "Planning"
  },
  {
    id: "4",
    title: "Financial Strategy",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    date: "22/05/2025 12:25 AM",
    status: "Planning"
  },
   {
    id: "5",
    title: "Pitch Deck: 2025",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    date: "22/05/2025 12:20 AM",
    status: "Planning"
  },

  // Started
  {
    id: "6",
    title: "Franchise Against Property Strategy",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "16/12/2024 1:38 PM",
    status: "Started"
  },
  {
    id: "7",
    title: "Dubai Marketing Campaign Strategy Planning",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "05/09/2025 7:23 PM",
    status: "Started"
  },
   {
    id: "8",
    title: "Investor Onboarding",
    project: "CUESTAY-DUBAI",
    assignee: "Shawaz Sharif",
    date: "22/05/2025 12:23 AM -> 31/05/2025",
    status: "Started"
  },
  {
    id: "9",
    title: "Business Plan: 2025 - 2027",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    date: "22/05/2025 12:19 AM",
    status: "Started"
  },

  // Active
  {
    id: "10",
    title: "Franchiseen Web App",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "15/12/2024 11:25 PM -> 27/12/2024",
    status: "Active"
  },
  {
    id: "11",
    title: "UAE Market Strategy",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    department: "MSSS",
    date: "25/12/2024 12:54 PM",
    status: "Active"
  },
  {
    id: "12",
    title: "Franchise Market Survey (UAE)",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "11/01/2025 4:49 PM",
    status: "Active"
  },

  // On Hold
  {
    id: "13",
    title: "Franchiseen App",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "25/12/2024 2:12 PM",
    status: "On Hold"
  },
  {
    id: "14",
    title: "Company Registration",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "25/12/2024 3:56 PM",
    status: "On Hold"
  },
  {
    id: "15",
    title: "Ignyte Partnership",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    department: "Administration",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "25/12/2024 4:07 PM",
    status: "On Hold"
  },

  // Done
  {
    id: "16",
    title: "Coin Strategy",
    project: "SHARIF-HQ",
    assignee: "Shawaz Sharif",
    department: "Administration",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "19/12/2024 9:56 PM -> 31/01/2025",
    status: "Done"
  },
   {
    id: "17",
    title: "Pitch Deck",
    project: "Franchiseen-02",
    assignee: "Shawaz Sharif",
    department: "Finance",
    assigneeAvatar: "https://github.com/shadcn.png",
    date: "15/12/2024 11:24 PM",
    status: "Done"
  },
];

export function TasksBoard() {
  return (
    <div className="w-full overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-[1000px]">
        {columns.map((col) => (
          <div key={col.id} className="flex-1 min-w-[200px] flex flex-col gap-3">
            {/* Column Header */}
            <div className="flex items-center gap-2 mb-1">
              <div className={cn("px-2 py-0.5 rounded-full text-xs font-medium text-foreground flex items-center gap-1.5", col.color.replace('bg-', 'bg-opacity-20 bg-'))}>
                 <div className={cn("w-1.5 h-1.5 rounded-full", col.color)} />
                 {col.label}
              </div>
              <span className="text-muted-foreground text-xs text-opacity-50 ml-auto mr-1">
                {mockTasks.filter(t => t.status === col.id).length}
              </span>
            </div>

            {/* Task List */}
            <div className="flex flex-col gap-3">
              {mockTasks
                .filter((task) => task.status === col.id)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    title={task.title}
                    project={task.project}
                    assignee={task.assignee}
                    assigneeAvatar={task.assigneeAvatar}
                    department={task.department}
                    date={task.date}
                    status={task.status}
                  />
                ))}
              
              {/* Special Case for "Done" or "New Task" button at end of list */}
              {col.id === "Done" && (
                <button className="flex items-center gap-2 p-3 rounded-xl bg-card border border-dashed border-border text-muted-foreground text-sm transition-colors text-left group hover:bg-accent/50">
                  <Plus className="w-4 h-4 group-hover:text-emerald-500 transition-colors" />
                  <span className="group-hover:text-foreground">New task</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
