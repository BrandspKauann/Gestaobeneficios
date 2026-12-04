export type LeadAttempt = { signature: string; submissionId: string };

const leadEndpoint = "https://gestao-sites-two.vercel.app/api/leads/formspree/gestao-beneficios";

export function prepareLeadAttempt(previous: LeadAttempt | null, fields: object): LeadAttempt {
  const signature = JSON.stringify(fields);
  if (previous?.signature === signature) return previous;
  return { signature, submissionId: globalThis.crypto.randomUUID() };
}

export async function submitLeadForm(formId: "diagnostico_beneficios" | "pagamento_folha", submissionId: string, fields: object) {
  const response = await fetch(leadEndpoint, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ formId, submissionId, fields }),
  });
  const receipt: { accepted?: boolean } | null = await response.json().catch(() => null);
  if (!response.ok || receipt?.accepted !== true) throw new Error("Lead receipt not confirmed");
}
