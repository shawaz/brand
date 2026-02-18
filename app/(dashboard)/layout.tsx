import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Brand ERP",
  description: "Franchise Brand ERP System",
};

import { AuthCheck } from "@/components/auth/AuthCheck";


import { TopNav } from "@/components/layout/TopNav";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthCheck>
      <div className="flex flex-col min-h-screen bg-zinc-950 text-white selection:bg-indigo-500/30">
        <TopNav />
        <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </AuthCheck>
  );
}
