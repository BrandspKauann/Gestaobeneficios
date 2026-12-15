import type { ArticleGuide } from "./article-guides";
import searchCopy from "./search-copy.json";

const slug = "reduzir-chamados-rh-beneficios";

export const chamados = {
  slug,
  ...searchCopy[slug],
  category: "Experiência do colaborador",
  focus: "comunicação do vale-refeição",
  checklist: ["Confirmar a previsão de crédito", "Orientar quem chegou depois do fechamento", "Medir dúvidas sobre a data"],
  updatedAt: "2026-12-15",
  image: "/images/editorial/reduzir-chamados-rh-beneficios.webp",
  imageAlt: "Duas colegas conferem o celular à mesa durante o almoço.",
  sections: [
    { id: "aviso", title: "O aviso que gerou a dúvida" },
    { id: "data", title: "A data que importa" },
    { id: "comunicado", title: "Como escrever um comunicado mais claro" },
    { id: "exemplo", title: "Um exemplo para se inspirar" },
    { id: "resultado", title: "Como saber se o novo aviso ajudou" },
  ],
  relatedSlugs: [
    "calendario-beneficios-2027-creditos-conferencias-renovacoes",
    "beneficios-admissao-colaborador-primeiro-dia",
    "indicadores-rh-beneficios",
  ],
  cta: {
    title: "Onde o RH perde tempo?",
    text: "Responda a seis perguntas e veja onde o trabalho manual pesa mais na gestão dos benefícios.",
    label: "Fazer diagnóstico",
    href: "/diagnostico",
  },
} satisfies ArticleGuide;
