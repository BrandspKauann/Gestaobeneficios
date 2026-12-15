import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { categories } from "../lib/category-data";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { DiagnosisBanner, SectionCover } from "./SectionBlocks";

export const metadata: Metadata = {
  title: "Benefícios para funcionários por necessidade",
  description: "Compare opções de saúde, apoio jurídico e integração com a folha de acordo com as prioridades do seu RH.",
  openGraph: { title: "Benefícios para funcionários por necessidade", description: "Compare opções de saúde, apoio jurídico e integração com a folha de acordo com as prioridades do seu RH.", url: "https://www.gestaobeneficios.com.br/categorias" }, twitter: { title: "Benefícios para funcionários por necessidade", description: "Compare opções de saúde, apoio jurídico e integração com a folha de acordo com as prioridades do seu RH." }, alternates: { canonical: "https://www.gestaobeneficios.com.br/categorias" },
};

export default function CategoriesPage() {
  return (
    <main>
      <SiteHeader />
      <div className="gbx">
        <SectionCover
          label="Categorias de benefícios"
          title={<>Qual benefício resolve a necessidade <em>da equipe?</em></>}
          intro="Compare cinco frentes pelo que muda para os colaboradores e pela rotina que cada uma exige do RH."
          image="/images/editorial/beneficios-admissao-colaborador-primeiro-dia.webp"
          alt="Equipe de RH em uma conversa com um novo colaborador"
        />
        <section aria-label="Escolha uma categoria" className="gbx-wrap gbx-pad gbx-directory">
          {categories.map((category) => (
            <a className="gbx-topic" href={`/categorias/${category.slug}`} key={category.slug}>
              <div className="gbx-photo"><img src={category.image} alt={category.imageAlt} /></div>
              <div>
                <p className="gbx-label">{category.index} &nbsp; {category.shortTitle}</p>
                <h2>{category.headline}</h2>
                <p>{category.description}</p>
                <span className="gbx-link">Ver análise <FiArrowRight aria-hidden="true" /></span>
              </div>
            </a>
          ))}
          <a className="gbx-topic gbx-wide" href="https://www.consultoriavr.com.br/" target="_blank" rel="noreferrer">
            <div className="gbx-photo">
              <img loading="lazy" src="/images/equipe-rh-operacao-beneficios-ai.webp" alt="Equipe avaliando a gestão de cartões e vales corporativos" />
            </div>
            <div>
              <p className="gbx-label">05 &nbsp; Cartões e vales</p>
              <h2>Como escolher entre VA, VR e cartões corporativos?</h2>
              <p>Essa análise é feita pela Consultoria VR, especialista do ecossistema Hirayama. Compare a aceitação na região da equipe e o trabalho de implantação.</p>
              <span className="gbx-link">Conhecer a Consultoria VR <FiArrowUpRight aria-hidden="true" /></span>
            </div>
          </a>
        </section>
        <DiagnosisBanner label="Descubra sua prioridade">Em menos de três minutos, veja onde agir primeiro.</DiagnosisBanner>
      </div>
      <SiteFooter />
    </main>
  );
}
