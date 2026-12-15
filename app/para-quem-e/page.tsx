import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { FiArrowRight, FiArrowDown, FiCheck } from "react-icons/fi";
import { DiagnosisBanner, SectionCover } from "../categorias/SectionBlocks";

export const metadata: Metadata = { title: "Consultoria de benefícios por porte da empresa", description: "Veja como as prioridades do RH mudam com o número de funcionários, as filiais e a estrutura de atendimento.", openGraph: { title: "Consultoria de benefícios por porte da empresa", description: "Veja como as prioridades do RH mudam com o número de funcionários, as filiais e a estrutura de atendimento.", url: "https://www.gestaobeneficios.com.br/para-quem-e" }, twitter: { title: "Consultoria de benefícios por porte da empresa", description: "Veja como as prioridades do RH mudam com o número de funcionários, as filiais e a estrutura de atendimento." }, alternates: { canonical: "https://www.gestaobeneficios.com.br/para-quem-e" } };

const profiles = [
  {
    id: "pequena", name: "Pequena", people: "Até 99 colaboradores", headline: "Cresça sem levar planilhas e retrabalho junto.",
    copy: "Defina quem inclui os novos funcionários, quem confere a fatura e quais benefícios a equipe realmente usa. Uma rotina simples facilita o próximo mês de contratações.",
    points: ["Responsabilidades e prazos bem definidos", "Benefícios com adesão real", "Custo previsível para o caixa"],
    image: "editorial/beneficios-admissao-colaborador-primeiro-dia",
    alt: "Pessoas da equipe conversando sobre a admissão de um colaborador",
  },
  {
    id: "media", name: "Média", people: "100 a 499 colaboradores", headline: "Ganhe escala sem multiplicar fornecedores e exceções.",
    copy: "Quando cada área segue um calendário, ajustes simples viram urgências. Reúna prazos e regras e identifique quais sistemas precisam compartilhar informações.",
    points: ["Integrações prioritárias", "Política por perfil de público", "Indicadores de uso e operação"],
    image: "editorial/retorno-bancario-folha-pagamento-conferencia",
    alt: "Duas profissionais conferindo dados da operação",
  },
  {
    id: "grande", name: "Grande", people: "500 ou mais colaboradores", headline: "Reduza a complexidade sem perder o controle.",
    copy: "Compare a adesão e os custos entre unidades. Separe as diferenças justificadas por localidade das exceções que precisam de revisão com os fornecedores.",
    points: ["Gestão dos contratos com fornecedores", "Auditoria de divergências entre filiais", "Atendimento por perfil de colaborador"],
    image: "equipe-rh-operacao-beneficios-ai",
    alt: "Equipe de RH revisando dados de diferentes unidades da empresa",
  },
];

export default function ForWhoPage() {
  return (
    <main>
      <SiteHeader />
      <div className="gbx">
        <SectionCover
          label="Para quem é"
          title={<>Quais benefícios rever quando a empresa <em>cresce?</em></>}
          intro="Descubra quais ajustes fazem sentido para a sua equipe, o seu caixa e a estrutura atual do RH."
          image="/images/editorial/calendario-beneficios-2027-creditos-conferencias-renovacoes.webp"
          alt="Equipe de gestão planejando os próximos passos da operação"
        />
        <nav className="gbx-jumps" aria-label="Encontre o porte da sua empresa">
          <div className="gbx-wrap">
            {profiles.map(({ id, people }) => (
              <a href={`#${id}`} key={id}>{people}<FiArrowDown aria-hidden="true" /></a>
            ))}
          </div>
        </nav>
        <div className="gbx-wrap gbx-rows">
          {profiles.map(({ id, name, people, headline, points, copy, image, alt }) => (
            <section className="gbx-profile gbx-pad" key={id} id={id}>
              <div className="gbx-photo"><img src={`/images/${image}.webp`} alt={alt} loading="lazy" /></div>
              <div>
                <p className="gbx-label">{name} empresa</p>
                <h2>{headline}</h2>
                <p><strong>{people}.</strong> {copy}</p>
                <ul>{points.map((point) => <li key={point}><FiCheck aria-hidden="true" />{point}</li>)}</ul>
                <a className="gbx-link" href="/diagnostico">Avaliar este cenário <FiArrowRight aria-hidden="true" /></a>
              </div>
            </section>
          ))}
        </div>
        <DiagnosisBanner label="Qual é o seu potencial de melhoria?" intro="Cruze porte, fornecedores, horas e nível de integração em uma leitura rápida.">
          Veja onde sua empresa pode ganhar eficiência agora.
        </DiagnosisBanner>
      </div>
      <SiteFooter />
    </main>
  );
}
