import { z } from "zod";

export const withdrawalSchema = z.object({
  amount: z
    .string()
    .trim()
    .min(1, "Enter an amount to withdraw")
    .refine((value) => {
      const amount = Number(value);
      return Number.isFinite(amount) && amount >= 0.01;
    }, "Minimum withdrawal amount is ₦0.01")
    .refine(
      (value) => /^\d+(\.\d{1,2})?$/.test(value),
      "Enter a valid amount with no more than 2 decimal places",
    ),
});

export type WithdrawalFormValues = z.infer<typeof withdrawalSchema>;
