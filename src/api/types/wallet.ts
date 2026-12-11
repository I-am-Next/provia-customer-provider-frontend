export interface Wallet {
  walletId: string;
  providerId: string;
  availableBalance: number;
  pendingBalance: number;
  reservedBalance: number;
  totalBalance: number;
}

export interface ProviderFinancialSummary {
  wallet: {
    availableBalance: number;
    pendingBalance: number;
    reservedBalance: number;
    totalBalance: number;
  };
  earnings: {
    materialsAdvances: number;
    labourPayments: number;
    totalReleasedToWallet: number;
  };
  withdrawals: {
    totalCompleted: number;
    totalPending: number;
    totalProcessing: number;
  };
  escrow: {
    currentlyHeld: number;
    numberOfActiveEscrows: number;
  };
}

export type WalletTransactionType =
  | "CREDIT"
  | "RESERVE"
  | "RESERVE_RELEASE"
  | "WITHDRAWAL"
  | "REFUND"
  | "ADJUSTMENT"
  | "MATERIAL_ADVANCE";

export interface WalletTransaction {
  transactionId: string;
  type: WalletTransactionType;
  amount: number;
  referenceId: string;
  description: string;
  occurredAt: string;
}

export type WithdrawalStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export interface Withdrawal {
  withdrawalId: string;
  amount: number;
  status: WithdrawalStatus;
  requestedAt: string;
}

export interface CreateWithdrawalPayload {
  amount: number;
}
