/* eslint-disable @next/next/no-html-link-for-pages -- Vinext relies on full document navigation between routes. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../components/SiteFooter";
import { categories } from "../../lib/category-data";
import { reportFor } from "../../lib/reports";
import { MagazineArticle } from "../MagazineArticle";
import { SiteHeader } from "../../components/SiteHeader";
import { articleBySlug, articles } from "../../lib/article-data";
import { FiArrowRight } from "react-icons/fi";
import { preview, artFor } from "../editorial";
import { guideBySlug, modifiedOn } from "../../lib/article-guides";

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
    openGraph: { title: article.title, description: article.description, url: canonical, type: "article", images: [{ url: image, alt: artFor(article.slug)?.alt || guide?.imageAlt || article.title }], modifiedTime: modifiedOn(article.slug), ...(guide?.publishedAt ? { publishedTime: guide.publishedAt } : {}) },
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
      { "@type": "BlogPosting", "@id": `${canonical}#article`, headline: article.title, description: article.description, mainEntityOfPage: canonical, url: canonical, inLanguage: "pt-BR", articleSection: article.category, dateModified: modifiedOn(article.slug), image: `https://www.gestaobeneficios.com.br${cover.image}`, ...(guide?.publishedAt ? { datePublished: guide.publishedAt } : {}), author: { "@type": "Organization", name: "Gestão de Benefícios", url: "https://www.gestaobeneficios.com.br" }, publisher: { "@type": "Organization", name: "Gestão de Benefícios", url: "https://www.gestaobeneficios.com.br" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://www.gestaobeneficios.com.br" },
        { "@type": "ListItem", position: 2, name: "Base de conhecimento", item: "https://www.gestaobeneficios.com.br/artigos" },
        { "@type": "ListItem", position: 3, name: article.title, item: canonical },
      ] },
    ],
  };
  const report = reportFor(article);
  const suggestions = [
    ...report.related,
    ...articles.filter(item => preview(item).topic === cover.topic).map(item => item.slug),
    ...articles.map(item => item.slug),
  ];
  const related = [...new Set(suggestions)].filter(slug => slug !== article.slug)
    .map(articleBySlug).filter(item => item !== undefined)
    .slice(0, 3).map(preview);

  return (
    <main className="magazine">
      <SiteHeader categories={categories.map(({ shortTitle, slug }) => ({ shortTitle, slug }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <MagazineArticle article={article} canonical={canonical} report={report} />
      <section className="read-next" aria-label="Artigos relacionados">
        <div>
          <h2>Continue a leitura</h2>
          <a href="/artigos">Ver base de conhecimento <FiArrowRight aria-hidden="true" /></a>
        </div>
        <div className="shelf-grid">
          {related.map(item => (
            <a className="shelf-story" key={item.slug} href={`/artigos/${item.slug}`}>
              <div className="shelf-cover"><img src={item.image} style={{ objectPosition: item.focus + "% center" }} alt="" width="960" height="540" loading="lazy" /></div>
              <div className="shelf-copy"><span className="ink-label">{item.category}</span><h3>{item.title}</h3></div>
            </a>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
