import { z } from "zod";

export const bookingAddressSchema = z.object({
  addressLine1: z
    .string()
    .trim()
    .min(1, "Address is required")
    .max(255, "Address is too long"),

  addressLine2: z.string().trim().max(255, "Address is too long").optional(),

  city: z
    .string()
    .trim()
    .min(1, "City is required")
    .max(100, "City is too long"),

  state: z.string().trim().max(100).optional(),

  postalCode: z.string().trim().max(20).optional(),

  country: z
    .string()
    .trim()
    .min(1, "Country is required")
    .max(100, "Country is too long"),
});

export const bookingFormSchema = z
  .object({
    description: z
      .string()
      .trim()
      .max(1000, "Description cannot exceed 1000 characters")
      .optional(),

    notes: z
      .string()
      .trim()
      .max(1000, "Notes cannot exceed 1000 characters")
      .optional(),

    scheduledStart: z.string().min(1, "Please select a start date and time"),

    scheduledEnd: z.string().min(1, "Please select an end date and time"),

    address: bookingAddressSchema,
  })
  .superRefine((values, context) => {
    const start = new Date(values.scheduledStart);
    const end = new Date(values.scheduledEnd);
    const now = new Date();

    if (Number.isNaN(start.getTime())) {
      context.addIssue({
        code: "custom",
        path: ["scheduledStart"],
        message: "Please enter a valid start date and time",
      });
      return;
    }

    if (Number.isNaN(end.getTime())) {
      context.addIssue({
        code: "custom",
        path: ["scheduledEnd"],
        message: "Please enter a valid end date and time",
      });
      return;
    }

    if (start <= now) {
      context.addIssue({
        code: "custom",
        path: ["scheduledStart"],
        message: "Booking must be scheduled in the future",
      });
    }

    if (end <= start) {
      context.addIssue({
        code: "custom",
        path: ["scheduledEnd"],
        message: "End time must be after start time",
      });
    }
  });

export type BookingFormValues = z.infer<typeof bookingFormSchema>;
