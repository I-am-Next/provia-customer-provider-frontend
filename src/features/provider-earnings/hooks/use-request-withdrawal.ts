"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { walletService } from "@/api/services/wallet.service";
import type { CreateWithdrawalPayload, Withdrawal } from "@/api/types/wallet";

import { providerFinancialKeys } from "./use-provider-financial-summary";

export function useRequestWithdrawal() {
  const queryClient = useQueryClient();

  return useMutation<Withdrawal, Error, CreateWithdrawalPayload>({
    mutationFn: walletService.requestWithdrawal,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: providerFinancialKeys.summary(),
        }),
        queryClient.invalidateQueries({
          queryKey: providerFinancialKeys.transactions(),
        }),
        queryClient.invalidateQueries({
          queryKey: providerFinancialKeys.withdrawals(),
        }),
      ]);
    },
  });
}
