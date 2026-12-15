import artwork from "./report-art.json";
import type { Article } from "../lib/article-data";
import { guideBySlug } from "../lib/article-guides";

// A base de conhecimento agrupa os termos editoriais mais específicos em temas de navegação.
function topicFor(slug: string, category: string) {
  if (category === "Folha de pagamento") return "Folha de pagamento";
  if (/plano|saude|dependentes/.test(slug)) return "Saúde";
  if (/admissao|onboarding|comunicacao|retencao|chamados/.test(slug)) return "Pessoas";
  if (/contrato|fornecedor|renovacao|lgpd|politica|governanca|auditoria|pat-/.test(slug)) return "Governança";
  return "Benefícios";
}

export type Art = {
  image: string;
  alt: string;
  accent: string;
  inset: string;
  insetAlt: string;
  caption: string;
  invite: string;
  prompt: string;
  aligned: boolean;
  focus: number;
};

export const artFor = (slug: string): Art | undefined => (artwork as Record<string, Art>)[slug];

export function preview({ title, description, slug, category }: Article) {
  const guide = guideBySlug(slug);
  const image = artFor(slug)?.image ?? guide?.image ?? "/images/equipe-rh-operacao-beneficios-ai.webp";
  const topic = topicFor(slug, category);
  return { title, description, slug, category, image, topic, focus: artFor(slug)?.focus ?? 50 };
}

export type Preview = ReturnType<typeof preview>;
