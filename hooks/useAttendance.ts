import { useState, useEffect, useCallback } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { supabase } from "@/lib/supabase";
import { differenceInSeconds } from "date-fns";

export function useAttendance() {
  const { user, authenticated } = usePrivy();
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [currentSessionStart, setCurrentSessionStart] = useState<Date | null>(null);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [hourlyRate, setHourlyRate] = useState(25); // Default, should fetch from profile

  // Fetch active session and hourly rate
  useEffect(() => {
    if (!authenticated || !user) return;

    async function fetchStatus() {
      // Get hourly rate
      const { data: userData } = await supabase
        .from("brand_users")
        .select("hourly_rate")
        .eq("privy_did", user!.id)
        .single();
      
      if (userData) {
        setHourlyRate(userData.hourly_rate);
      }

      // Get active session
      const { data: activeSession } = await supabase
        .from("brand_attendance_logs")
        .select("*")
        .eq("user_did", user!.id)
        .eq("status", "active")
        .single(); // Should only be one active session

      if (activeSession) {
        setIsClockedIn(true);
        setCurrentSessionStart(new Date(activeSession.start_time));
        setCurrentSessionId(activeSession.id);
      } else {
        setIsClockedIn(false);
        setCurrentSessionStart(null);
        setCurrentSessionId(null);
      }
    }

    fetchStatus();
  }, [user, authenticated]);

  // Update timer every second if clocked in
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isClockedIn && currentSessionStart) {
      interval = setInterval(() => {
        const now = new Date();
        const diff = differenceInSeconds(now, currentSessionStart);
        setElapsedTime(diff);
      }, 1000);
    } else {
      setElapsedTime(0);
    }
    return () => clearInterval(interval);
  }, [isClockedIn, currentSessionStart]);

  const clockIn = useCallback(async () => {
    if (!user) return;
    const now = new Date();
    const { data, error } = await supabase
      .from("brand_attendance_logs")
      .insert({
        user_did: user.id,
        start_time: now.toISOString(),
        status: "active",
      })
      .select()
      .single();

    if (error) {
      console.error("Error clocking in:", error);
      return;
    }

    setIsClockedIn(true);
    setCurrentSessionStart(now);
    setCurrentSessionId(data.id);
  }, [user]);

  const clockOut = useCallback(async () => {
    if (!currentSessionId || !currentSessionStart) return;
    const now = new Date();
    const duration = differenceInSeconds(now, currentSessionStart);
    const earnings = (duration / 3600) * hourlyRate; // Calculate earnings

    const { error } = await supabase
      .from("brand_attendance_logs")
      .update({
        end_time: now.toISOString(),
        duration_seconds: duration,
        status: "completed",
        earnings: earnings,
      })
      .eq("id", currentSessionId);

    if (error) {
      console.error("Error clocking out:", error);
      return;
    }

    setIsClockedIn(false);
    setCurrentSessionStart(null);
    setCurrentSessionId(null);
    setElapsedTime(0);
  }, [currentSessionId, currentSessionStart, hourlyRate]);

  const currentEarnings = (elapsedTime / 3600) * hourlyRate;

  return {
    isClockedIn,
    clockIn,
    clockOut,
    elapsedTime,
    currentEarnings,
    hourlyRate,
  };
}
