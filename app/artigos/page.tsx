import type { Metadata } from "next";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { articles } from "../lib/article-data";

export const metadata: Metadata = { title: "Guias de benefícios para RH e financeiro", description: "Encontre orientações para revisar contratos, conferir a folha e planejar o custo dos benefícios da equipe.", openGraph: { title: "Guias de benefícios para RH e financeiro", description: "Encontre orientações para revisar contratos, conferir a folha e planejar o custo dos benefícios da equipe.", url: "https://www.gestaobeneficios.com.br/artigos" }, twitter: { title: "Guias de benefícios para RH e financeiro", description: "Encontre orientações para revisar contratos, conferir a folha e planejar o custo dos benefícios da equipe." }, alternates: { canonical: "https://www.gestaobeneficios.com.br/artigos" } };

export default function ArticlesPage() { return <main><SiteHeader /><section className="inner-hero compact-hero"><div className="inner-hero-copy"><p className="eyebrow"><span /> Biblioteca prática</p><h1>Guias para administrar benefícios e folha</h1><p>Guias curtos para RH e financeiro organizarem dados, comunicação e prioridades antes de qualquer mudança.</p></div></section><section className="content-section article-library"><div className="article-library-grid">{articles.map(a => <a href={`/artigos/${a.slug}`} key={a.slug}><span>{a.category}</span><h2>{a.title}</h2><p>{a.description}</p><b>Ler artigo</b></a>)}</div></section><SiteFooter /></main>; }
