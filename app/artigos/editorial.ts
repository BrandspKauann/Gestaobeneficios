import type { Article } from "../lib/article-data";
import { guideBySlug } from "../lib/article-guides";

// A biblioteca agrupa os termos editoriais mais específicos em temas de navegação.
function topicFor(slug: string, category: string) {
  if (category === "Folha de pagamento") return "Folha de pagamento";
  if (/plano|saude|dependentes/.test(slug)) return "Saúde";
  if (/admissao|onboarding|comunicacao|retencao|chamados/.test(slug)) return "Pessoas";
  if (/contrato|fornecedor|renovacao|lgpd|politica|governanca|auditoria|pat-/.test(slug)) return "Governança";
  return "Benefícios";
}

const covers = {
  counsel: "home/juridico-sm",
  teamReview: "home/integrada-sm",
  meal: "home/bem-estar-sm",
  mobile: "home/financeiro-sm",
  health: "categoria-saude-bem-estar-ai",
  law: "categoria-cuidado-juridico-ai",
  finance: "categoria-saude-financeira-ai",
  operations: "categoria-gestao-integrada-ai",
  team: "equipe-rh-operacao-beneficios-ai",
  payroll: "pagamento-folha-rh",
  hiring: "editorial/beneficios-admissao-colaborador-primeiro-dia",
  planning: "editorial/orcamento-beneficios-2027-reajuste-crescimento-equipe",
  calendar: "editorial/calendario-beneficios-2027-creditos-conferencias-renovacoes",
  records: "editorial/recadastramento-pat-novembro-2026-rh-contabilidade",
};

const fallback: Record<string, keyof typeof covers> = {
  "checklist-renovacao-beneficios": "counsel",
  "governanca-beneficios-cfo-rh": "teamReview",
  "beneficios-corporativos-por-onde-comecar": "operations",
  "folha-pagamento-trocar-instituicao-ou-renegociar": "finance",
  "reajuste-plano-saude-empresarial": "payroll",
  "mudanca-instituicao-folha-transicao-primeiro-pagamento": "mobile",
  "coparticipacao-plano-saude": "health",
  "dependentes-plano-empresarial-inclusao-elegibilidade": "hiring",
  "plano-odontologico-empresarial-pacote-beneficios": "team",
  "sinistralidade-plano-saude-empresa": "records",
  "beneficio-flexivel-ou-va-vr": "meal",
  "politica-de-beneficios-clara": "law",
  "reduzir-chamados-rh-beneficios": "mobile",
  "auditoria-beneficios-corporativos": "operations",
  "indicadores-rh-beneficios": "planning",
  "onboarding-beneficios-colaboradores": "hiring",
  "troca-de-fornecedor-beneficios": "calendar",
  "rede-credenciada-plano-saude": "health",
  "beneficios-para-empresas-em-crescimento": "payroll",
  "lgpd-gestao-de-beneficios": "law",
  "comunicacao-beneficios-mudanca": "hiring",
  "beneficios-e-retencao": "meal",
  "custo-invisivel-beneficios": "finance",
  "diagnostico-beneficios-sem-fornecedor": "teamReview",
};

export function preview({ title, description, slug, category }: Article) {
  const guide = guideBySlug(slug);
  const image = guide?.image ?? `/images/${covers[fallback[slug] ?? "team"]}.webp`;
  const topic = topicFor(slug, category);
  return { title, description, slug, category, image, topic };
}

export type Preview = ReturnType<typeof preview>;
