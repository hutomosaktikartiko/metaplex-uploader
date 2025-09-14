import { clusterApiUrl } from "@solana/web3.js";

export const NETWORK = import.meta.env.VITE_NETWORK;
export const RPC_ENDPOINT = clusterApiUrl(NETWORK);

// Solana
export const LAMPORTS_PER_SOL = 1_000_000_000;

// UI
export const TOAST_DURATION = 5000;
