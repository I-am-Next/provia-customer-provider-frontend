"use client";

import { useQuery } from "@tanstack/react-query";

import { walletService } from "@/api/services/wallet.service";

export function useWithdrawalDetails(withdrawalId: string) {
  return useQuery({
    queryKey: ["provider-financials", "withdrawal", withdrawalId],

    queryFn: () => walletService.getWithdrawal(withdrawalId),

    enabled: Boolean(withdrawalId),

    staleTime: 15_000,
    retry: 1,
  });
}
