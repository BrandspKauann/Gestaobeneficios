/* eslint-disable @next/next/no-html-link-for-pages -- Vinext relies on full document navigation between routes. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../components/SiteFooter";
import { categories } from "../../lib/category-data";
import { chamados } from "../../lib/chamados";
import { ChamadosArticle } from "../ChamadosArticle";
import { SiteHeader } from "../../components/SiteHeader";
import { articleBySlug, articles } from "../../lib/article-data";
import { BenefitsComparisonArticle } from "../../components/BenefitsComparisonArticle";
import { PracticalArticle } from "../../components/PracticalArticle";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { preview } from "../editorial";
import { guideBySlug } from "../../lib/article-guides";

export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = articleBySlug((await params).slug);
  if (!article) return {};
  const canonical = `https://www.gestaobeneficios.com.br/artigos/${article.slug}`;
  const guide = guideBySlug(article.slug);
  const image = `https://www.gestaobeneficios.com.br${preview(article).image}`;
  return {
    title: { absolute: article.title },
    description: article.description,
    alternates: { canonical },
    openGraph: { title: article.title, description: article.description, url: canonical, type: "article", images: [{ url: image, alt: guide?.imageAlt || article.title }], ...(guide ? { modifiedTime: guide.updatedAt, ...(guide?.publishedAt ? { publishedTime: guide.publishedAt } : {}) } : {}) },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [image] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = articleBySlug((await params).slug);
  if (!article) notFound();
  const guide = guideBySlug(article.slug);
  const canonical = `https://www.gestaobeneficios.com.br/artigos/${article.slug}`;
  const cover = preview(article);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BlogPosting", "@id": `${canonical}#article`, headline: article.title, description: article.description, mainEntityOfPage: canonical, url: canonical, inLanguage: "pt-BR", articleSection: article.category, dateModified: guide?.updatedAt, image: `https://www.gestaobeneficios.com.br${cover.image}`, ...(guide?.publishedAt ? { datePublished: guide.publishedAt } : {}), author: { "@type": "Organization", name: "Gestão de Benefícios", url: "https://www.gestaobeneficios.com.br" }, publisher: { "@type": "Organization", name: "Gestão de Benefícios", url: "https://www.gestaobeneficios.com.br" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.gestaobeneficios.com.br" },
        { "@type": "ListItem", position: 2, name: "Biblioteca", item: "https://www.gestaobeneficios.com.br/artigos" },
        { "@type": "ListItem", position: 3, name: article.title, item: canonical },
      ] },
    ],
  };
  const updatedLabel = guide ? new Date(`${guide.updatedAt}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" }) : "";
  const magazine = article.slug === chamados.slug;
  const comparison = article.slug === "beneficio-flexivel-ou-va-vr";
  const contents = guide?.sections ?? (comparison ? [
    { id: "modelo", title: "O modelo da empresa" },
    { id: "criterios", title: "Critérios para comparar" },
    { id: "roteiro", title: "Roteiro para o RH" },
  ] : [
    { id: "observar", title: "O que vale observar" },
    { id: "checklist", title: "Checklist prático" },
    { id: "avancar", title: "Como avançar sem improviso" },
  ]);
  const suggestions = [
    ...(guide?.relatedSlugs ?? []),
    ...articles.filter(item => preview(item).topic === cover.topic).map(item => item.slug),
    ...articles.map(item => item.slug),
  ];
  const related = [...new Set(suggestions)].filter(slug => slug !== article.slug)
    .map(articleBySlug).filter(item => item !== undefined)
    .slice(0, Math.max(3, guide?.relatedSlugs.length ?? 0)).map(preview);

  return (
    <main className={magazine ? "magazine" : undefined}>
      <SiteHeader categories={magazine ? categories.map(({ shortTitle, slug }) => ({ shortTitle, slug })) : undefined} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      {magazine ? <ChamadosArticle canonical={canonical} /> : <article className="read">
        <header className="read-head">
          <div>
            <a className="read-back" href="/artigos"><FiArrowLeft aria-hidden="true" /> Biblioteca</a>
            <p className="ink-label">{article.category}</p>
            <h1>{article.title}</h1>
            <p className="read-lead">{article.description}</p>
            <p className="read-credit">
              Por Gestão de Benefícios
              {guide && <span>Atualizado em <time dateTime={guide.updatedAt}>{updatedLabel}</time></span>}
            </p>
          </div>
          <figure>
            <img src={cover.image} alt={guide?.imageAlt || ""} width="1440" height="810" fetchPriority="high" />
            {guide?.image && <figcaption>Imagem ilustrativa gerada por IA.</figcaption>}
          </figure>
        </header>
        <div id="gb-permission" />
      <div className="read-layout">
          <nav className="read-index" aria-label="Neste artigo">
            <p>Neste artigo</p>
            <ol>
              {contents.map(section => <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>)}
            </ol>
          </nav>
          <div className="read-body">
            {guide ? <PracticalArticle guide={guide} /> : comparison ? <BenefitsComparisonArticle /> : <>
              <section id="observar">
                <h2>O que vale observar</h2>
                <p>Quando o tema é {article.focus}, comparar apenas preço ou uma lista de opções costuma deixar pontos importantes de fora. Uma decisão bem conduzida começa ao colocar o cenário da empresa e das pessoas no centro da conversa.</p>
                <p>O objetivo não é encontrar uma resposta automática, e sim definir critérios claros, reunir informação suficiente e transformar a próxima ação em algo compreensível para RH, financeiro e colaboradores.</p>
              </section>
              <section id="checklist">
                <h2>Checklist prático</h2>
                <ul>{article.checklist.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
              <section id="avancar">
                <h2>Como avançar sem improviso</h2>
                <p>Registre o que já funciona, os pontos de atrito e o que precisa ser validado. Em seguida, escolha uma prioridade e acompanhe o efeito dela antes de abrir várias frentes ao mesmo tempo.</p>
                <p>Se o cenário ainda estiver confuso, o diagnóstico inicial ajuda a organizar perguntas antes de decidir qualquer fornecedor ou modelo.</p>
                <a className="button" href="/diagnostico">Fazer diagnóstico gratuito</a>
              </section>
            </>}
          </div>
        </div>
      </article>}
      <section className="read-next" aria-label="Artigos relacionados">
        <div>
          <h2>Continue a leitura</h2>
          <a href="/artigos">Toda a biblioteca <FiArrowRight aria-hidden="true" /></a>
        </div>
        <div className="shelf-grid">
          {related.map(item => (
            <a className="shelf-story" key={item.slug} href={`/artigos/${item.slug}`}>
              <div className="shelf-cover"><img src={item.image} alt="" width="960" height="540" loading="lazy" /></div>
              <div className="shelf-copy"><span className="ink-label">{item.category}</span><h3>{item.title}</h3></div>
            </a>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
