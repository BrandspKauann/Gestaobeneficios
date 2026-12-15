import { type Article } from "./article-data";
import { guideBySlug, type ArticleGuide } from "./article-guides";
import { chamados } from "./chamados";
import existing from "./report-features.json";
import people from "./report-people.json";
import decisions from "./report-decisions.json";

type Source = { label: string; href: string };
type Tool = { title: string; body: string[] };
type Story = {
  lead: string;
  intro: string;
  quote?: string;
  marks?: string[];
  tool?: Tool;
  sections?: ArticleGuide["sections"];
  related?: string[];
  sources?: Source[];
};

const stories: Record<string, Story> = {
  ...existing,
  ...people,
  ...decisions,
  [chamados.slug]: {
    lead: "Uma pergunta na hora do almoço revela o que faltou no comunicado do vale-refeição.",
    intro: "Antes de responder pela décima vez quando o vale vai cair, releia o aviso que a equipe recebeu. Imagine que você tem dez minutos para escolher onde almoçar e o saldo do cartão só dá para um café. O aviso responde à pergunta mais urgente? ==Quando o saldo estará disponível?==",
  },
  "beneficio-flexivel-ou-va-vr": {
    lead: "Na saída do turno, a escolha entre dois cartões cabe na distância até o restaurante que ainda está aberto.",
    intro: "Pense numa equipe dividida entre a fábrica e o escritório. A área de compras recebe uma proposta para reunir benefícios num só cartão. Antes de contar as categorias disponíveis, o RH tem uma pergunta para fazer. ==Onde a equipe conseguiria usar o saldo amanhã?==",
    quote: "O restaurante do outro lado da cidade pode aparecer na lista e ainda ficar fora do alcance de quem tem meia hora para almoçar.",
    sections: [
      { id: "modelo", title: "Qual modelo combina com a sua empresa?", paragraphs: [
        "O vale-alimentação e o vale-refeição atendem a necessidades de alimentação e refeição. Um modelo flexível pode reunir outras categorias, conforme a solução contratada e a política da empresa. A diferença aparece no uso diário, no entendimento dos saldos e no trabalho para resolver um problema.",
        "No escritório do exemplo, os funcionários têm restaurantes por perto. Na fábrica, o último turno faz a pausa depois que parte do comércio fecha. Se o RH ouvir apenas o pessoal da sede, a proposta pode parecer ótima e deixar de fora justamente quem já tinha dificuldade.",
      ] },
      { id: "criterios", title: "Compare os critérios antes de mudar", paragraphs: [
        "Escolha alguns estabelecimentos citados pelo time em cada turno. Confira com o fornecedor a **categoria de saldo aceita** em cada endereço e como verificar se o cadastro continua ativo. Um ponto no mapa diz pouco sobre o horário de atendimento.",
        "Use a mesma situação ao conversar com dois fornecedores. Registre as respostas e a informação que ainda falta confirmar por escrito.",
      ] },
      { id: "teste", title: "O que acontece quando o pagamento falha?", paragraphs: [
        "Na demonstração, imagine que uma pessoa da fábrica chega ao caixa com saldo, mas a compra é recusada. Peça que o fornecedor mostre onde o titular confere a categoria, qual canal atende naquele horário e como ele acompanha a solução.",
        "Agora troque de lado. O que o RH consegue verificar sem pedir uma captura da tela do colaborador? Se cada ocorrência precisa passar por três pessoas até chegar ao suporte, registre esse percurso junto das condições comerciais.",
      ] },
      { id: "roteiro", title: "Um roteiro simples para o RH", paragraphs: [
        "Antes de levar a escolha para aprovação, junte os endereços confirmados, os limites de cada proposta e o esforço da primeira carga. Verifique o tratamento dos saldos anteriores e quem responde por cada etapa da implantação.",
        "Se a dificuldade principal está em dois estabelecimentos, peça ao fornecedor atual que avalie esses pontos. Se o problema está no controle de várias categorias, compare a rotina de pedidos e de conciliação. As condições variam por fornecedor e contrato.",
        "Depois da primeira carga, retome as conversas por turno. Pergunte em quais locais houve dificuldade e se as pessoas conseguiram resolver o problema no próprio canal. Assim, o RH pode confrontar a demonstração com a experiência da equipe.",
      ] },
    ],
    tool: {
      title: "Pedido de demonstração para o fornecedor",
      body: [
        "Nossa equipe trabalha em [unidades e turnos]. Precisamos conferir a aceitação de [categoria] em [endereços], especialmente no intervalo de [horário]. Como podemos confirmar o atendimento nesses pontos?",
        "Na apresentação, mostrem o caminho de uma compra recusada e de um ajuste no pedido mensal, desde a abertura até a confirmação. Indiquem também quem acompanha os saldos durante uma eventual troca.",
      ],
    },
    related: ["troca-de-fornecedor-beneficios", chamados.slug, "indicadores-rh-beneficios"],
  },
};

export function reportFor(article: Article) {
  const guide = guideBySlug(article.slug);
  const story: Story = stories[article.slug] ?? {
    lead: guide?.openingTitle || article.description,
    intro: guide?.intro?.join(" ") || "",
  };
  const sections = story.sections ?? guide?.sections ?? [];
  const sources = [
    ...(story.sources ?? []),
    ...sections.flatMap(section => section.sources ?? []),
    ...(guide?.sources ?? []).map(({ label, url }) => ({ label, href: url })),
  ];
  const referenceLinks = Array.from(new Map(sources.map(source => [source.href, source])).values());
  const related = story.related || guide?.relatedSlugs || [];
  const content = [story.lead, story.intro, story.quote, ...sections.flatMap(s =>
    [s.title, ...(s.paragraphs ?? []), ...(s.items ?? [])]), ...(story.tool?.body ?? [])];
  const minutes = article.slug === chamados.slug ? 5 : Math.max(1,
    Math.ceil(content.join(" ").trim().split(/\s+/).length / 200));
  const comparison = article.slug === "beneficio-flexivel-ou-va-vr";
  return {
    ...story, sections, related, referenceLinks,
    minutes: comparison ? minutes + 1 : minutes,
    cta: comparison ? { label: "Comparar cartões", href: "https://www.consultoriavr.com.br/#diagnostico" } :
      { label: "Fazer diagnóstico", href: guide?.cta.href || "/diagnostico" },
  };
}

export type Report = ReturnType<typeof reportFor>;
