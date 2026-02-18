"use client";

import { useEffect } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { supabase } from "@/lib/supabase";

export function AuthCheck({ children }: { children: React.ReactNode }) {
  const { user, authenticated, ready } = usePrivy();

  useEffect(() => {
    async function syncUser() {
      if (authenticated && user && user.id) {
        // Check if user exists in brand_users
        const { data, error } = await supabase
          .from("brand_users")
          .select("privy_did")
          .eq("privy_did", user.id)
          .single();

        if (error && error.code === "PGRST116") {
          // User not found, insert
          const { error: insertError } = await supabase.from("brand_users").insert({
            privy_did: user.id,
            email: user.email?.address || null,
            name: user.email?.address?.split("@")[0] || user.id.slice(0, 8),
            wallet_address: user.wallet?.address || null,
          });

          if (insertError) {
            console.error("Error creating user profile:", insertError);
          } else {
            console.log("User profile created.");
          }
        } else if (error) {
          console.error("Error checking user profile:", error);
        }
      }
    }

    if (ready && authenticated) {
      syncUser();
    }
  }, [user, authenticated, ready]);

  return <>{children}</>;
}
