import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number")
  .max(20, "Phone number is too long")
  .regex(/^\+?[0-9\s()-]+$/, "Enter a valid phone number");

export const customerPersonalSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Enter your first name")
    .max(80, "First name is too long"),

  lastName: z
    .string()
    .trim()
    .min(2, "Enter your last name")
    .max(80, "Last name is too long"),

  phone: phoneSchema,
});

export const customerLocationSchema = z.object({
  country: z.string().trim().min(2, "Enter your country").max(100),

  state: z.string().trim().min(2, "Enter your state").max(100),

  city: z.string().trim().min(2, "Enter your city").max(100),

  area: z.string().trim().min(2, "Enter your area or neighbourhood").max(150),
});

export const customerOnboardingSchema = customerPersonalSchema.merge(
  customerLocationSchema,
);

export type CustomerOnboardingValues = z.infer<typeof customerOnboardingSchema>;
