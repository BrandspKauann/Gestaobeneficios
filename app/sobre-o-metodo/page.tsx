import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { FiArrowDown, FiBarChart2, FiCompass, FiSliders, FiTarget } from "react-icons/fi";
import { DiagnosisBanner, SectionCover } from "../categorias/SectionBlocks";

export const metadata: Metadata = { title: "Como funciona a análise de benefícios", description: "Conheça as etapas do diagnóstico e veja como dados da operação ajudam a definir prioridades de revisão com o RH.", openGraph: { title: "Como funciona a análise de benefícios", description: "Conheça as etapas do diagnóstico e veja como dados da operação ajudam a definir prioridades de revisão com o RH.", url: "https://www.gestaobeneficios.com.br/sobre-o-metodo" }, twitter: { title: "Como funciona a análise de benefícios", description: "Conheça as etapas do diagnóstico e veja como dados da operação ajudam a definir prioridades de revisão com o RH." }, alternates: { canonical: "https://www.gestaobeneficios.com.br/sobre-o-metodo" } };

const steps = [
  {
    name: "Mapear",
    title: "Onde sua empresa perde tempo e dinheiro?",
    text: "Mapeamos fornecedores, portais, regras, movimentações, integrações e responsáveis para revelar os gargalos que a rotina esconde.",
    example: "Em uma admissão, quantas vezes o RH digita os mesmos dados?",
    image: "editorial/recadastramento-pat-novembro-2026-rh-contabilidade",
    alt: "Profissionais conferindo o cadastro de benefícios",
  },
  {
    name: "Mensurar",
    title: "Qual é o impacto no resultado?",
    text: "Transformamos horas operacionais, ajustes e divergências em uma estimativa transparente de custo, risco e valor percebido.",
    example: "Quanto tempo a equipe gasta por mês com essas inclusões e correções?",
    image: "editorial/orcamento-beneficios-2027-reajuste-crescimento-equipe",
    alt: "Análise de despesas com planilha e calculadora",
  },
  {
    name: "Priorizar",
    title: "O que deve mudar primeiro?",
    text: "Comparamos o impacto esperado e o esforço de cada mudança para orientar onde a empresa deve concentrar tempo e investimento.",
    example: "Vale integrar os cadastros ou basta ajustar quem confere cada etapa?",
    image: "editorial/calendario-beneficios-2027-creditos-conferencias-renovacoes",
    alt: "Gestores definindo prioridades em um quadro de planejamento",
  },
];

const principles = [
  { Icon: FiTarget, title: "Prioridade definida", text: "Você identifica a primeira decisão a tomar antes de procurar fornecedores." },
  { Icon: FiBarChart2, title: "Números transparentes", text: "Você vê quais dados entraram em cada estimativa e como fizemos a conta." },
  { Icon: FiSliders, title: "Análise proporcional", text: "O porte, o perfil dos colaboradores e a estrutura do RH orientam a recomendação." },
  { Icon: FiCompass, title: "Próximo passo responsável", text: "Avaliamos se faz sentido ajustar a operação atual ou considerar uma troca." },
];

export default function MethodPage() {
  return (
    <main>
      <SiteHeader />
      <div className="gbx">
        <SectionCover
          label="Nosso método"
          title={<>Como definimos o que <em>revisar primeiro</em></>}
          intro="Mapeamos a rotina, calculamos o impacto e mostramos qual decisão pode gerar mais resultado antes de comparar soluções."
          image="/images/equipe-rh-operacao-beneficios-ai.webp"
          alt="Equipe de RH revisando a operação de benefícios"
        >
          <a className="gbx-link" href="#etapas">Conhecer as etapas <FiArrowDown aria-hidden="true" /></a>
        </SectionCover>
        <section id="etapas" className="gbx-wrap gbx-pad">
          <p className="gbx-label">O método em três etapas</p>
          <h2>Diagnóstico antes de produto.</h2>
          <p className="gbx-lead">Veja como aplicamos o método a uma situação comum do RH, a inclusão de um funcionário nos benefícios da empresa.</p>
          <ol className="gbx-steps">
            {steps.map(({ name, title, text, example, image, alt }, index) => (
              <li key={name}>
                <div className="gbx-photo"><img src={`/images/${image}.webp`} alt={alt} loading="lazy" /></div>
                <p className="gbx-label">0{index + 1} &nbsp; {name}</p>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="gbx-example"><strong>Na admissão</strong>{example}</div>
              </li>
            ))}
          </ol>
        </section>
        <section className="gbx-principles">
          <div className="gbx-wrap gbx-pad">
            <div>
              <p className="gbx-label">O que você ganha</p>
              <h2>Mais segurança para decidir.<br /><em>Mais clareza para investir.</em></h2>
            </div>
            <div className="gbx-benefits">
              {principles.map(({ Icon, title, text }) => (
                <article key={title}>
                  <Icon aria-hidden="true" />
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <DiagnosisBanner label="Aplique o método">Descubra a primeira ação que pode melhorar sua gestão.</DiagnosisBanner>
      </div>
      <SiteFooter />
    </main>
  );
}
