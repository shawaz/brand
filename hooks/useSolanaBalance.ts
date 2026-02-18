import { useEffect, useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { Connection, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";

export function useSolanaBalance() {
  const { user } = usePrivy();
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    if (!user?.wallet?.address) return;

    const fetchBalance = async () => {
      try {
        const connection = new Connection("https://api.mainnet-beta.solana.com");
        const publicKey = new PublicKey(user.wallet!.address);
        const balance = await connection.getBalance(publicKey);
        setBalance(balance / LAMPORTS_PER_SOL);
      } catch (error) {
        console.error("Error fetching Solana balance:", error);
      }
    };

    fetchBalance();
  }, [user?.wallet?.address]);

  return balance;
}
