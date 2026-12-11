import { apiClient } from "@/api/axios/client";

import type {
  CreateWithdrawalPayload,
  ProviderFinancialSummary,
  Wallet,
  WalletTransaction,
  Withdrawal,
} from "@/api/types/wallet";

export const walletService = {
  async getWallet(): Promise<Wallet> {
    const response = await apiClient.get("/wallet");

    return response.data.data;
  },

  async getFinancialSummary(): Promise<ProviderFinancialSummary> {
    const response = await apiClient.get("/wallet/financial-summary");

    return response.data.data;
  },

  async getTransactions(): Promise<WalletTransaction[]> {
    const response = await apiClient.get("/wallet/transactions");

    return response.data.data;
  },

  async getWithdrawals(): Promise<Withdrawal[]> {
    const response = await apiClient.get("/withdrawals");

    return response.data.data;
  },

  async getWithdrawal(withdrawalId: string): Promise<Withdrawal> {
    const response = await apiClient.get(`/withdrawals/${withdrawalId}`);

    return response.data.data;
  },

  async requestWithdrawal(
    payload: CreateWithdrawalPayload,
  ): Promise<Withdrawal> {
    const response = await apiClient.post("/withdrawals", payload);

    return response.data.data;
  },
};
