import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number")
  .max(20, "Phone number is too long")
  .regex(/^\+?[0-9\s()-]+$/, "Enter a valid phone number");

export const providerOnboardingSchema = z
  .object({
    providerType: z.enum(["INDIVIDUAL", "BUSINESS"]),

    firstName: z.string().trim().max(100).optional(),
    lastName: z.string().trim().max(100).optional(),

    displayName: z
      .string()
      .trim()
      .min(2, "Enter the name customers should see")
      .max(255, "Display name is too long"),

    businessName: z.string().trim().max(255).optional(),

    category: z.string().trim().min(1, "Select a service category"),

    phone: phoneSchema,

    description: z
      .string()
      .trim()
      .max(2000, "Description cannot exceed 2000 characters"),

    yearsOfExperience: z
      .number()
      .int("Enter a whole number")
      .min(0, "Experience cannot be negative")
      .max(60, "Experience cannot exceed 60 years"),
  })
  .superRefine((data, context) => {
    if (data.providerType === "INDIVIDUAL") {
      if (!data.firstName || data.firstName.trim().length < 2) {
        context.addIssue({
          code: "custom",
          path: ["firstName"],
          message: "Enter your first name",
        });
      }

      if (!data.lastName || data.lastName.trim().length < 2) {
        context.addIssue({
          code: "custom",
          path: ["lastName"],
          message: "Enter your last name",
        });
      }
    }

    if (data.providerType === "BUSINESS") {
      if (!data.businessName || data.businessName.trim().length < 2) {
        context.addIssue({
          code: "custom",
          path: ["businessName"],
          message: "Enter your business name",
        });
      }
    }
  });

export type ProviderOnboardingValues = z.infer<typeof providerOnboardingSchema>;
