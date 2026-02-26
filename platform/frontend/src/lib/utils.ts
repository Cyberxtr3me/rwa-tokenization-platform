import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency }).format(amount);
}

export function formatPercentage(value: number): string {
  return new Intl.NumberFormat("es-AR", { style: "percent", minimumFractionDigits: 1 }).format(value / 100);
}

export function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatTokenAmount(amount: bigint, decimals = 18): string {
  const value = Number(amount) / Math.pow(10, decimals);
  return new Intl.NumberFormat("es-AR", { maximumFractionDigits: 4 }).format(value);
}
