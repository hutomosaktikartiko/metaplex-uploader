import { useWallet as useSolanaWallet } from "@solana/wallet-adapter-react";

export function useWallet() {
  const wallet = useSolanaWallet();

  return {
    ...wallet,
    isConnected: wallet.connected && !!wallet.publicKey,
  };
}
