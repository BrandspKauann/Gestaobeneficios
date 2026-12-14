import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { categories } from "../lib/category-data";

export const metadata: Metadata = {
  title: "Benefícios para funcionários por necessidade",
  description: "Compare opções de saúde, apoio jurídico e integração com a folha de acordo com as prioridades do seu RH.",
  openGraph: { title: "Benefícios para funcionários por necessidade", description: "Compare opções de saúde, apoio jurídico e integração com a folha de acordo com as prioridades do seu RH.", url: "https://www.gestaobeneficios.com.br/categorias" }, twitter: { title: "Benefícios para funcionários por necessidade", description: "Compare opções de saúde, apoio jurídico e integração com a folha de acordo com as prioridades do seu RH." }, alternates: { canonical: "https://www.gestaobeneficios.com.br/categorias" },
};

export default function CategoriesPage() {
  return (
    <main><SiteHeader />
      <section className="inner-hero compact-hero">
        <div className="inner-hero-copy"><p className="eyebrow"><span /> Escolha com mais clareza</p><h1>Qual benefício resolve a necessidade da equipe?</h1><p>Compare cinco frentes pela dor que resolvem e pelo resultado que podem gerar — antes de escolher um fornecedor.</p></div>
      </section>
      <section className="category-index content-section">
        {categories.map((category) => (
          <a className="category-index-card" href={`/categorias/${category.slug}`} key={category.slug}>
            <span>{category.index}</span><div><img src={category.image} alt="" /><p>{category.title}</p><h2>{category.headline}</h2><small>{category.description}</small></div><b>Ver</b>
          </a>
        ))}
        <a
          className="category-index-card"
          href="https://www.consultoriavr.com.br/"
          target="_blank"
          rel="noreferrer"
        >
          <span>05</span>
          <div>
            <img src="/images/equipe-rh-operacao-beneficios-ai.webp" alt="Equipe avaliando a gestão de cartões e vales corporativos" />
            <p>Cartões e vales</p>
            <h2>Escolhas mais claras para VA, VR e cartões corporativos.</h2>
            <small>Esta frente é analisada pela Consultoria VR, especialista do ecossistema Hirayama.</small>
          </div>
          <b>Ver análise</b>
        </a>
      </section>
      <section className="inline-cta"><p className="eyebrow"><span /> Descubra sua prioridade</p><h2>Em menos de três minutos, veja onde agir primeiro.</h2><a className="button" href="/diagnostico">Fazer diagnóstico gratuito</a></section>
      <SiteFooter />
    </main>
  );
}
