"use server";

import { redirect } from "next/navigation";
import { waitlistLeadSchema } from "@/lib/schemas/waitlist";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function createWaitlistLead(formData: FormData) {
  // Validera all input med Zod innan något sparas i Supabase.
  const parsed = waitlistLeadSchema.safeParse({
    companyName: formData.get("companyName"),
    email: formData.get("email"),
    monthlyRevenueSek: formData.get("monthlyRevenueSek")
  });

  if (!parsed.success) {
    redirect("/?status=validation-error");
  }

  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("waitlist_leads").insert({
    company_name: parsed.data.companyName,
    email: parsed.data.email,
    monthly_revenue_sek: parsed.data.monthlyRevenueSek
  });

  if (error) {
    redirect("/?status=save-error");
  }

  redirect("/?status=saved");
}
