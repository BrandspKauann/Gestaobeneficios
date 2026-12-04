import assert from "node:assert/strict";
import test from "node:test";
import { prepareLeadAttempt, submitLeadForm } from "../app/lib/lead-submission.ts";

test("reuses the same submission ID only for an unchanged attempt", () => {
  const original = { email: "quote@example.invalid" };
  const attempt = prepareLeadAttempt(null, original);
  assert.equal(prepareLeadAttempt(attempt, { ...original }).submissionId, attempt.submissionId);
  assert.notEqual(prepareLeadAttempt(attempt, { email: "new@example.invalid" }).submissionId, attempt.submissionId);
});

test("both forms use the private intake path and require a receipt", async (t) => {
  const requested = [];
  const endpoint = "https://gestao-sites-two.vercel.app/api/leads/formspree/gestao-beneficios";
  t.mock.method(globalThis, "fetch", async (url, request) => {
    assert.equal(url, endpoint);
    requested.push(JSON.parse(request.body));
    return Response.json({ accepted: requested.length === 2 });
  });
  const fields = { email: "quote@example.invalid" };
  const { submissionId } = prepareLeadAttempt(null, fields);
  await assert.rejects(submitLeadForm("diagnostico_beneficios", submissionId, fields), /receipt/i);
  await submitLeadForm("pagamento_folha", submissionId, fields);
  assert.deepEqual(requested, [
    { formId: "diagnostico_beneficios", submissionId, fields },
    { formId: "pagamento_folha", submissionId, fields },
  ]);
});
