type LeadResponse =
  | { ok: true; accepted: true }
  | { ok: false; message: string; errors?: Record<string, string> };

export async function readLeadResponse(res: Response, form: HTMLFormElement): Promise<LeadResponse> {
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    return {
      ok: false,
      message: body?.message || "Something went wrong. Please email us instead.",
      errors: body?.errors,
    };
  }
  if (body?.ok === true && body?.accepted === true) return { ok: true, accepted: true };

  // A browser may have autofilled the hidden input. Keep the visible fields
  // intact for a manual retry. Never resubmit automatically.
  const hidden = form.elements.namedItem("company_site");
  if (hidden instanceof HTMLInputElement) hidden.value = "";
  return { ok: false, message: "We couldn't confirm your message was sent. Please try again or email us." };
}
