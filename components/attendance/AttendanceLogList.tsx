"use client";

import { useEffect, useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { supabase } from "@/lib/supabase";
import { format, differenceInMinutes } from "date-fns";

type AttendanceLog = {
  id: string;
  start_time: string;
  end_time: string | null;
  duration_seconds: number | null;
  earnings: number | null;
  status: string;
};

export function AttendanceLogList() {
  const { user } = usePrivy();
  const [logs, setLogs] = useState<AttendanceLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    async function fetchLogs() {
      const { data, error } = await supabase
        .from("brand_attendance_logs")
        .select("*")
        .eq("user_did", user!.id)
        .order("start_time", { ascending: false })
        .limit(10); // Last 10 sessions

      if (error) {
        console.error("Error fetching logs:", error);
      } else {
        setLogs(data || []);
      }
      setLoading(false);
    }

    fetchLogs();
  }, [user]);

  if (loading) return <div className="text-muted-foreground text-sm">Loading history...</div>;
  if (logs.length === 0) return <div className="text-muted-foreground text-sm">No recent sessions found.</div>;

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="min-w-full divide-y divide-border">
        <thead className="bg-muted">
          <tr>
            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Duration</th>
            <th scope="col" className="px-3 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Earnings</th>
            <th scope="col" className="px-3 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-transparent">
          {logs.map((log) => (
            <tr key={log.id}>
              <td className="whitespace-nowrap px-3 py-3 text-sm text-foreground">
                {format(new Date(log.start_time), "MMM d, yyyy")}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-sm text-foreground font-mono">
                {log.duration_seconds 
                  ? `${Math.floor(log.duration_seconds / 3600)}h ${Math.floor((log.duration_seconds % 3600) / 60)}m`
                  : "-"}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-sm text-right font-mono text-emerald-400">
                {log.earnings ? `$${log.earnings.toFixed(2)}` : "-"}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-sm text-right">
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                  log.status === 'active' 
                    ? 'bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/20' 
                    : 'bg-muted text-muted-foreground ring-1 ring-inset ring-border'
                }`}>
                  {log.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
