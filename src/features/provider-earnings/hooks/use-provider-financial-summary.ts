"use client";

import { useQuery } from "@tanstack/react-query";

import { walletService } from "@/api/services/wallet.service";

export const providerFinancialKeys = {
  all: ["provider-financials"] as const,
  summary: () => [...providerFinancialKeys.all, "summary"] as const,
  transactions: () => [...providerFinancialKeys.all, "transactions"] as const,
  withdrawals: () => [...providerFinancialKeys.all, "withdrawals"] as const,
};

export function useProviderFinancialSummary() {
  return useQuery({
    queryKey: providerFinancialKeys.summary(),
    queryFn: walletService.getFinancialSummary,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useProviderWalletTransactions() {
  return useQuery({
    queryKey: providerFinancialKeys.transactions(),
    queryFn: walletService.getTransactions,
    staleTime: 30_000,
    retry: 1,
  });
}

export function useProviderWithdrawals() {
  return useQuery({
    queryKey: providerFinancialKeys.withdrawals(),
    queryFn: walletService.getWithdrawals,
    staleTime: 30_000,
    retry: 1,
  });
}
