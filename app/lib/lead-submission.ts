export type LeadAttempt = { signature: string; submissionId: string };

const leadEndpoint = "https://gestao-sites-two.vercel.app/api/leads/forms/gestao-beneficios";
type PublicFormId = "diagnostico_beneficios" | "pagamento_folha";

export function leadFormAction(formId: PublicFormId) {
  return leadEndpoint + "?formId=" + formId;
}

export function leadAttribution() {
  const query = new URLSearchParams(window.location.search);
  const attribution: Record<string, string> = { page_path: window.location.pathname };
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const value = query.get(key)?.trim();
    if (value) attribution[key] = value.slice(0, 160);
  }
  if (document.referrer) {
    try { attribution.referrer_domain = new URL(document.referrer).hostname; }
    catch { /* No usable referral information. */ }
  }
  return attribution;
}

export function prepareLeadAttempt(previous: LeadAttempt | null, fields: object): LeadAttempt {
  const signature = JSON.stringify(fields);
  if (previous?.signature === signature) return previous;
  return { signature, submissionId: globalThis.crypto.randomUUID() };
}

export async function submitLeadForm(formId: PublicFormId, submissionId: string, fields: object) {
  const response = await fetch(leadEndpoint, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ formId, submissionId, fields }),
  });
  const receipt: { accepted?: boolean } | null = await response.json().catch(() => null);
  if (!response.ok || receipt?.accepted !== true) { globalThis.dispatchEvent?.(new CustomEvent('hirayama:receipt', { detail: 'error' })); throw new Error("Lead receipt not confirmed"); }
  globalThis.dispatchEvent?.(new CustomEvent('hirayama:receipt', { detail: 'ok' }));
}
