import type { MetadataRoute } from "next";
import { categories } from "./lib/category-data";
import { articles } from "./lib/article-data";
import { guideBySlug } from "./lib/article-guides";

const siteUrl = "https://www.gestaobeneficios.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-14");
  const homepageLastModified = new Date("2026-12-14T00:00:00.000Z");
  const fixedRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: homepageLastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/diagnostico`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/diagnostico-folha`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/pagamento-de-folha`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/categorias`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/artigos`, lastModified: articles.map(a => guideBySlug(a.slug)?.updatedAt).filter(Boolean).sort().at(-1), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/para-quem-e`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/sobre-o-metodo`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${siteUrl}/categorias/${category.slug}`,
    lastModified: category.slug === "antecipacao-salarial" ? undefined : lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({ url: `${siteUrl}/artigos/${article.slug}`, lastModified: [guideBySlug(article.slug)?.updatedAt || "", "2026-12-14"].sort().at(-1), changeFrequency: "monthly", priority: 0.7 }));
  return [...fixedRoutes, ...categoryRoutes, ...articleRoutes];
}
