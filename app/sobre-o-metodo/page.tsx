/* eslint-disable @next/next/no-html-link-for-pages -- Vinext requires document navigation across these routes. */
import type { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa6";
import { LuArrowDown, LuMoveRight, LuPlus, LuArrowUpRight } from "react-icons/lu";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

const title = "Como a Hirayama avalia os benefícios da sua empresa";
const description = "Conheça o atendimento de Ewerton Hirayama e veja como RH e financeiro podem comparar custos, uso e rede de atendimento antes de renovar ou trocar de fornecedor.";
const url = "https://www.gestaobeneficios.com.br/sobre-o-metodo";
const cover = "/images/metodo-hirayama.webp";
const image = new URL(cover, url).href;

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [{ url: image, width: 1859, height: 846 }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const stages = [
  {
    name: "Ouvir o RH e o financeiro",
    text: "Começamos pela decisão que a empresa precisa tomar e pelo prazo que tem. O RH traz as dúvidas que mais se repetem. O financeiro mostra onde o orçamento apertou. Juntos, definimos o que precisa ser preservado.",
    question: "De qual benefício a equipe mais sentiria falta?",
    photo: "recadastramento-pat-novembro-2026-rh-contabilidade",
    alt: "Dois profissionais conferem registros no notebook e em documentos impressos",
  },
  {
    name: "Entender o que mudou",
    text: "Revisamos faturas, adesões e movimentações do mesmo período. Se o RH gasta horas corrigindo inclusões, seguimos o cadastro da admissão até a folha para localizar onde a informação se perde.",
    question: "Quanto tempo o RH gasta corrigindo o mesmo erro?",
    photo: "orcamento-beneficios-2027-reajuste-crescimento-equipe",
    alt: "Planilhas e calculadora na mesa de trabalho",
  },
  {
    name: "Comparar alternativas",
    text: "Colocamos o contrato atual e as propostas lado a lado, com o mesmo número de pessoas. Comparamos preço, atendimento nas cidades da equipe, regras de uso e trabalho necessário para implantar cada opção.",
    question: "Uma proposta mais barata atende bem todas as filiais?",
    photo: "beneficios-admissao-colaborador-primeiro-dia",
    alt: "Equipe reunida para analisar documentos de benefícios",
  },
  {
    name: "Acompanhar a implantação",
    text: "Com a decisão tomada, ajudamos o RH a organizar prazos, responsáveis e o aviso aos colaboradores. No primeiro fechamento, orientamos a equipe a conferir as inclusões e os descontos e a encaminhar as dúvidas ao responsável.",
    question: "Quem confere a primeira fatura e orienta a equipe?",
    photo: "calendario-beneficios-2027-creditos-conferencias-renovacoes",
    alt: "Profissionais organizam o calendário de trabalho em um quadro",
  },
];

function Stages() {
  return <section className="mp-stages" id="etapas" aria-labelledby="mp-stages-title">
    <div className="gb-wrap">
      <div className="mp-flow">
        <p className="gb-label">Etapas da consultoria</p>
        <h2 id="mp-stages-title">Da primeira conversa<br /> <em>ao primeiro fechamento.</em></h2>
        <div className="mp-steps">
          {stages.map(({ name, text, question, photo, alt }, index) => (
            <div className="mp-stage" key={name}>
              <details name="etapa" open={index === 0}>
                <summary>
                  <span aria-hidden="true">0{index + 1}</span>
                  {name}
                  <LuPlus aria-hidden="true" />
                </summary>
                <p>{text}</p>
              </details>
              <figure>
                <img loading="lazy" src={`/images/editorial/${photo}.webp`} alt={alt} />
                <figcaption>
                  <span className="gb-label">Pergunta da etapa 0{index + 1}</span>
                  {question}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>;
}

function Example() {
  return <section className="mp-example" aria-labelledby="mp-example-title">
    <div className="gb-wrap">
      <div>
        <p className="gb-label">O método na prática</p>
        <h2 id="mp-example-title">A fatura subiu 10%.<br /><em>É hora de trocar?</em></h2>
        <p className="gb-sub">Imagine um plano de saúde empresarial em que dez pessoas entraram no último mês. Antes de pedir outra cotação, vale refazer a conta.</p>
        <dl className="mp-costs">
          <div><dt>Mês anterior</dt><dd>100 pessoas × R$ 500</dd><dd>R$ 50.000</dd></div>
          <div><dt>Mês atual</dt><dd>110 pessoas × R$ 500</dd><dd>R$ 55.000</dd></div>
        </dl>
        <p className="mp-note">Exemplo ilustrativo com valor uniforme por pessoa.</p>
      </div>
      <div className="mp-choice">
        <h3>O custo por pessoa <em>ficou igual.</em></h3>
        <p>Neste exemplo, o gasto cresceu porque a equipe aumentou. O que fazer agora depende de como o plano atende a empresa.</p>
        <dl>
          <div><dt>Manter</dt><dd>Se a rede atende bem e o custo cabe no novo orçamento, a prioridade pode ser atualizar a previsão de despesas.</dd></div>
          <div><dt>Renegociar</dt><dd>Se a equipe está satisfeita, mas o gasto passou do limite, vale discutir condições com a operadora atual.</dd></div>
          <div><dt>Comparar</dt><dd>Se faltam opções de atendimento em uma filial, confira quais prestadores cada alternativa oferece naquela região.</dd></div>
        </dl>
        <a className="gb-more" href="/artigos/checklist-renovacao-beneficios">Ler o guia de renovação <LuArrowUpRight aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}

export default function MethodPage() {
  return <>
    <SiteHeader />
    <main className="method-page">
      <section className="mp-hero">
        <img src={cover} alt="" width="1859" height="846" fetchPriority="high" />
        <div className="gb-wrap">
          <p className="gb-label">Nosso método</p>
          <h1>Antes da cotação,<br /><em>uma conversa.</em></h1>
          <p className="gb-sub">O que funciona bem para a sua equipe? O que pesa no orçamento? Na Hirayama, é por aí que começa a revisão dos benefícios da sua empresa.</p>
          <a className="mp-jump" href="#etapas"><LuArrowDown aria-hidden="true" />Conheça as etapas</a>
        </div>
      </section>
      <div id="gb-permission" />
      <section className="gb-wrap mp-advisor" aria-labelledby="mp-advisor-title">
        <div className="mp-portrait">
          <img src="/images/ewerton-hirayama.jpg" alt="Ewerton Hirayama" width="400" height="400" />
          <a href="https://www.linkedin.com/in/ewertonhirayama" target="_blank" rel="noreferrer">
            Perfil no LinkedIn <LuArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div>
          <p className="gb-label">Quem atende sua empresa</p>
          <h2 id="mp-advisor-title">Ewerton <em>Hirayama</em></h2>
          <p className="mp-role">Consultor de Seguros e Benefícios Corporativos</p>
          <p className="gb-sub">Recebeu uma proposta mais barata, mas tem receio de perder um hospital importante para a equipe? Essa já é uma boa razão para conversar com o Ewerton.</p>
          <p className="gb-sub">Ele ouve quem administra os benefícios e quem aprova o orçamento. Com o RH, avalia o perfil da equipe, a rotatividade e o uso dos serviços. Com a direção, explica o que cada escolha muda nos custos e na rotina.</p>
          <a className="gb-more" target="_blank" rel="noreferrer" href="https://wa.link/3gwhbl">
            <FaWhatsapp aria-hidden="true" /> Conversar com a Hirayama <LuArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <Stages />
      <Example />
      <section className="gb-wrap mp-start">
        <div>
          <p className="gb-label">Diagnóstico gratuito</p>
          <h2>Por onde <em>começar?</em></h2>
          <p className="gb-sub">Responda a seis perguntas para estimar quanto tempo o RH dedica à gestão de benefícios. Ao final, você pode pedir uma análise da sua empresa.</p>
        </div>
        <a className="gb-action" href="/diagnostico">Iniciar diagnóstico <LuMoveRight aria-hidden="true" /></a>
      </section>
    </main>
    <SiteFooter />
  </>;
}
