"use client";

import { useSearchParams } from "next/navigation";
import { resolveInitialService } from "@/lib/validation";
import { ContactForm } from "./ContactForm";

export function ContactFormWithQuery() {
  const searchParams = useSearchParams();
  const initialService = resolveInitialService(searchParams.get("service"));
  return <ContactForm key={initialService} initialService={initialService} />;
}
