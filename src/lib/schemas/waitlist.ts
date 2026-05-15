import { z } from "zod";

const requiredText = z
  .string({
    required_error: "Fältet är obligatoriskt."
  })
  .trim()
  .min(1, "Fältet är obligatoriskt.");

export const waitlistLeadSchema = z.object({
  companyName: requiredText
    .min(2, "Ange minst 2 tecken.")
    .max(80, "Ange högst 80 tecken."),
  email: requiredText.email("Ange en giltig e-postadress."),
  monthlyRevenueSek: requiredText
    .regex(/^\d+$/, "Ange endast siffror.")
    .transform((value) => Number(value))
    .pipe(
      z
        .number()
        .int("Beloppet måste vara ett heltal.")
        .min(0, "Beloppet kan inte vara negativt.")
        .max(100_000_000, "Ange ett lägre belopp.")
    )
});

export type WaitlistLeadInput = z.infer<typeof waitlistLeadSchema>;
