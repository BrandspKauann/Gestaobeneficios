/* eslint-disable @next/next/no-html-link-for-pages -- Vinext requires document navigation across these routes. */
import { LuArrowUpRight, LuMoveRight, LuPlus } from "react-icons/lu";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { HomeCover } from "./components/HomeCover";
import { Priority } from "./components/Priority";
import { categories } from "./lib/category-data";
import { articleBySlug } from "./lib/article-data";
import { preview } from "./artigos/editorial";

const questions = [
  ["A rede atende onde a equipe mora?", "Confira a disponibilidade de atendimento perto das unidades e o que dificulta o uso no dia a dia."],
  ["A quem recorrer quando surge uma dúvida?", "Veja como avaliar os canais de orientação, os assuntos atendidos e a privacidade do colaborador."],
  ["O custo fica claro para quem usa?", "Entenda quais condições e limites conferir antes de apresentar uma solução à equipe."],
  ["O fechamento depende de várias planilhas?", "Veja como conferir as movimentações entre o cadastro do RH, os fornecedores e a folha."],
];

const picks = [
  "calendario-beneficios-2027-creditos-conferencias-renovacoes",
  "beneficios-admissao-colaborador-primeiro-dia",
  "beneficio-flexivel-ou-va-vr",
  "orcamento-beneficios-2027-reajuste-crescimento-equipe",
].map(slug => preview(articleBySlug(slug)!));

const answers = [
  ["O que preciso ter em mãos para começar?", "Uma estimativa do tamanho da equipe, do número de fornecedores e das horas que o RH dedica às conferências. Você pode começar sem enviar contratos ou dados dos colaboradores."],
  ["O que vou receber no diagnóstico gratuito?", "Você vê na tela uma estimativa das horas de trabalho, dos custos da operação e do risco de divergências. O resultado indica qual assunto investigar primeiro com a sua equipe."],
  ["Preciso trocar os fornecedores que já tenho?", "Você pode manter os contratos atuais. Às vezes, a prioridade é corrigir um cadastro, ajustar o calendário de movimentações ou explicar melhor como usar um benefício."],
  ["E se a principal dificuldade estiver na folha?", "Há uma análise específica para o pagamento de folha. Ela considera o fluxo de arquivos, as conferências e o atendimento à equipe, com espaço para explicar a realidade da empresa."],
];

export default function Home() {
  return <>
    <div className="gb-overlay"><SiteHeader /></div>
    <main className="gb-home">
      <HomeCover />
      <div id="gb-permission" />
      <Priority items={categories.map((c, i) => ({
        name: c.shortTitle, href: "/categorias/" + c.slug, photo: c.image, alt: c.imageAlt,
        question: questions[i][0], detail: questions[i][1],
      }))} />

      <section className="gb-wash">
        <div className="gb-wrap gb-method">
          <div className="gb-pair">
            <img loading="lazy" src="/images/equipe-rh-operacao-beneficios-ai.webp" alt="Equipe de RH reunida para revisar a operação de benefícios" />
            <img loading="lazy" src="/images/editorial/orcamento-beneficios-2027-reajuste-crescimento-equipe.webp" alt="Conferência do orçamento na mesa de trabalho" />
          </div>
          <div>
            <p className="gb-label">Nosso método</p>
            <h2>Antes de renovar,<br /><em>olhe para o uso.</em></h2>
            <p className="gb-sub">Imagine que a empresa paga por uma rede ampla, mas a equipe de uma filial precisa viajar para conseguir atendimento. O valor da fatura, sozinho, esconde esse problema.</p>
            <p className="gb-sub">Na Hirayama, cruzamos o que está no contrato com os pedidos que chegam ao RH. Assim, você pode decidir o que manter, renegociar ou mudar.</p>
            <a className="gb-more" href="/sobre-o-metodo">Conheça o método <LuMoveRight /></a>
          </div>
        </div>
      </section>

      <section className="gb-wrap gb-reading">
        <div className="gb-reading-head">
          <div><p className="gb-label">Base de conhecimento</p><h2>Guias para quem <em>decide.</em></h2></div>
          <a className="gb-more" href="/artigos">Ver todos os artigos <LuMoveRight /></a>
        </div>
        <div className="gb-guides">
          {picks.map(({ image, slug, title, topic }) => <a href={`/artigos/${slug}`} key={slug}>
            <img loading="lazy" src={image} alt="" />
            <div><span>{topic}</span><h3>{title}</h3></div>
            <LuArrowUpRight aria-hidden />
          </a>)}
        </div>
      </section>

      <section className="gb-pay">
        <img loading="lazy" alt="" src="/images/pagamento-folha-rh.webp" />
        <div className="gb-wrap">
          <p className="gb-label">Pagamento de folha</p>
          <h2>Quando um ajuste vira<br />parte da <em>rotina.</em></h2>
          <p className="gb-sub">Se todo mês o RH corrige o mesmo desconto, vale seguir o caminho da informação. Descubra onde a divergência começa.</p>
          <a className="gb-action" href="/pagamento-de-folha">Conhecer a análise da folha <LuMoveRight /></a>
        </div>
      </section>

      <section className="gb-wrap gb-faq">
        <div>
          <p className="gb-label">Dúvidas frequentes</p>
          <h2>Antes de <em>começar.</em></h2>
          <div className="gb-person">
            <img loading="lazy" src="/images/ewerton-hirayama.jpg" alt="Ewerton Hirayama" />
            <div><strong>Ewerton Hirayama</strong><span>Consultor de benefícios corporativos</span>
              <a className="gb-more" target="_blank" rel="noreferrer" href="https://wa.link/3gwhbl">Conversar no WhatsApp <LuArrowUpRight /></a>
            </div>
          </div>
        </div>
        <div>{answers.map(([q, answer], i) => <details key={q}>
          <summary>{q} <LuPlus aria-hidden /></summary>
          <p>{answer}</p>
          {i === 3 && <a className="gb-more" href="/diagnostico-folha">Avaliar a folha <LuMoveRight /></a>}
        </details>)}</div>
      </section>

      <section className="gb-end"><div className="gb-wrap">
        <h2>Por onde começar a <em>revisão?</em></h2>
        <a className="gb-action" href="/diagnostico">Solicitar diagnóstico gratuito <LuMoveRight /></a>
      </div></section>
    </main>
    <SiteFooter />
  </>;
}
