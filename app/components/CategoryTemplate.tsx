import { FiArrowRight, FiCheck, FiPlus } from "react-icons/fi";
import { DiagnosisBanner } from "../categorias/SectionBlocks";
import { categories, type Category } from "../lib/category-data";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function CategoryTemplate({ category }: { category: Category }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: category.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: category.headline,
    description: category.metaDescription,
    image: category.image,
    articleSection: "Benefícios corporativos",
    about: category.title,
  };
  const relatedCategories = categories.filter((item) => item.slug !== category.slug);

  const scenes = [
    "beneficios-admissao-colaborador-primeiro-dia", "recadastramento-pat-novembro-2026-rh-contabilidade",
    "orcamento-beneficios-2027-reajuste-crescimento-equipe", "retorno-bancario-folha-pagamento-conferencia",
  ];
  return (
    <main>
      <SiteHeader />
      <div className="gbx">
        <section className="gbx-wrap gbx-guide">
          <nav aria-label="Navegação estrutural">
            {[["/", "Início"], ["/categorias", "Categorias"]].map(([href, title]) => (
            <a key={href} href={href}>{title}<span aria-hidden="true"> /</span></a>
          ))}
          <b aria-current="page">{category.shortTitle}</b>
          </nav>
          <div className="gbx-split">
            <div>
              <p className="gbx-label">{`${category.title} para empresas`}</p>
              <h1>{category.headline}</h1>
              <p className="gbx-lead">{category.description}</p>
              <a className="gbx-button" href="/diagnostico">Avaliar esta solução para minha empresa <FiArrowRight aria-hidden="true" /></a>
            </div>
            <div className="gbx-photo"><img src={category.image} alt={category.imageAlt} fetchPriority="high" /></div>
          </div>
        </section>
        <div id="gb-permission" />

        <nav className="gbx-jumps" aria-label="Nesta análise">
          <div className="gbx-wrap">
            <a href="#entenda">Entenda a categoria</a>
            <a href="#sinais">Sinais</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#criterios">Critérios</a>
            <a href="#roteiro">Roteiro de auditoria</a>
            <a href="#duvidas">Dúvidas</a>
          </div>
        </nav>

        <article>
          <section className="gbx-wrap gbx-split gbx-pad gbx-overview" id="entenda">
            <div>
              <p className="gbx-label">ENTENDA A CATEGORIA</p>
              <h2>O que é {category.title.toLocaleLowerCase("pt-BR")}?</h2>
              <p>{category.summary[0]}</p>
              <p className="gbx-note">{category.disclaimer}</p>
            </div>
            <aside className="gbx-callout">
              <h3>O que o RH precisa guardar</h3>
              <ul>{category.takeaways.map((takeaway) => <li key={takeaway}><FiCheck aria-hidden="true" />{takeaway}</li>)}</ul>
            </aside>
          </section>

          <section className="gbx-signs" id="sinais">
            <div className="gbx-wrap gbx-pad">
              <p className="gbx-label">Sinais para investigar</p>
              <h2>{category.question}</h2>
              <div className="gbx-signal-grid">
                {category.signs.map((sign, index) => (
                  <div key={sign.title}><span>0{index + 1}</span><h3>{sign.title}</h3><p>{sign.text}</p></div>
                ))}
              </div>
            </div>
          </section>

          <section className="gbx-wrap gbx-pad" id="como-funciona">
            <div className="gbx-split gbx-process">
              <div>
                <p className="gbx-label">COMO FUNCIONA NA PRÁTICA</p>
                <h2>Da escolha ao acompanhamento</h2>
                <ol className="gbx-list">
                  {category.howItWorks.map((step, index) => (
                    <li key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>
                  ))}
                </ol>
              </div>
              <div className="gbx-photo"><img src={`/images/editorial/${scenes[Number(category.index) - 1]}.webp`} alt="" loading="lazy" /></div>
            </div>
            <aside className="gbx-myth">
              <div><p className="gbx-label">Mito de mercado</p><blockquote>“{category.myth}”</blockquote></div>
              <p>{category.shift}</p>
            </aside>
          </section>

          <section className="gbx-matrix" id="criterios">
            <div className="gbx-wrap gbx-pad">
              <p className="gbx-label">CRITÉRIOS DE DECISÃO</p>
              <h2>Como comparar propostas?</h2>
              <p className="gbx-lead">Leve as mesmas perguntas a cada fornecedor. Peça exemplos que permitam conferir o custo, o uso e a qualidade do atendimento.</p>
              <table aria-label={`Critérios para avaliar ${category.title}`}>
                <thead><tr><th scope="col">Dimensão</th><th scope="col">Pergunta de auditoria</th><th scope="col">Evidências a solicitar</th></tr></thead>
                <tbody>{category.criteria.slice(0, 4).map((criterion) => (
                  <tr key={criterion.dimension}>
                    <th scope="row">{criterion.dimension}</th>
                    <td>{criterion.question}</td>
                    <td><span>Evidências a solicitar</span>{criterion.evidence}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </section>

          <section className="gbx-wrap gbx-split gbx-pad gbx-audit" id="roteiro">
            <div>
              <p className="gbx-label">ROTEIRO DE AUDITORIA</p>
              <h2>Antes de contratar</h2>
              <ol className="gbx-list">{category.checklist.slice(0, 4).map((item, index) => <li key={item}><span>0{index + 1}</span><p>{item}</p></li>)}</ol>
            </div>
            <aside className="gbx-callout">
              <p className="gbx-label">Indicadores</p>
              <h3>Depois de contratar</h3>
              {category.metrics.slice(0, 3).map((metric) => <div key={metric.label}><strong>{metric.label}</strong><p>{metric.text}</p></div>)}
            </aside>
          </section>

          <section className="gbx-wrap gbx-pad gbx-faq" id="duvidas">
            <div>
              <p className="gbx-label">Dúvidas comuns</p><h2>{category.shortTitle}</h2>
            </div>
            <div>
              {category.faqs.map((faq) => (
                <details key={faq.question}><summary>{faq.question}<FiPlus aria-hidden="true" /></summary><p>{faq.answer}</p></details>
              ))}
            </div>
          </section>
        </article>

        <section className="gbx-wrap gbx-related gbx-pad">
          <p className="gbx-label">Compare outras frentes</p>
          <h2>Explore outras categorias</h2>
          <div className="gbx-signal-grid">
            {relatedCategories.map((item) => (
              <a href={`/categorias/${item.slug}`} key={item.slug}>
                <div className="gbx-photo"><img src={item.image} alt={item.imageAlt} loading="lazy" /></div>
                <h3>{item.shortTitle}<FiArrowRight aria-hidden="true" /></h3>
              </a>
            ))}
          </div>
        </section>

        <DiagnosisBanner intro="Em menos de três minutos, cruze porte, dispersão e rotina para descobrir onde agir primeiro.">
          Veja se esta categoria deve entrar no seu plano de ação.
        </DiagnosisBanner>
      </div>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </main>
  );
}
