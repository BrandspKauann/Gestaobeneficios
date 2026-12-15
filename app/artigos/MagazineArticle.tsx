import type { CSSProperties } from "react";
import { FiArrowRight, FiChevronDown, FiClock, FiUser } from "react-icons/fi";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { chamados } from "../lib/chamados";
import type { Article } from "../lib/article-data";
import { modifiedOn } from "../lib/article-guides";
import type { Report } from "../lib/reports";
import { PracticalArticle, RichText } from "../components/PracticalArticle";
import { CopyText, ReadingProgress } from "./ArticleTools";
import { ChamadosArticle } from "./ChamadosArticle";
import { artFor, preview } from "./editorial";

type Props = { article: Article; canonical: string; report: Report };

function ArticleIndex({ sections }: Pick<Report, "sections">) {
  return <nav aria-label="Seções do artigo">
    <ol>{sections.map(section => <li key={section.id}>
      <a href={`#${section.id}`}>{section.title}</a>
    </li>)}</ol>
  </nav>;
}

function Lines() {
  return <svg className="report-waves" viewBox="0 0 300 84" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".85">
    {Array.from({ length: 8 }, (_, i) =>
      <path key={i} d={`M -12 ${i * 9} C 86 ${72 + i * 5}, 128 ${-12 + i * 7}, 215 ${94 + i * 3}`} />)}
  </svg>;
}

function ArticleAside({ canonical, article, report }: Props) {
  const url = encodeURIComponent(canonical);
  const art = artFor(article.slug);
  return <aside className="report-aside" aria-label="Leitura e compartilhamento">
    <div className="report-toc report-desktop"><h2>Neste artigo</h2><ArticleIndex sections={report.sections} /></div>
    <div className="report-promo">
      <Lines />
      <h2>{article.slug === chamados.slug ? <><em>Onde o RH</em> perde tempo?</> : art?.invite || "Como está a sua operação?"}</h2>
      <p>{art?.prompt || "Identifique onde o trabalho manual pesa mais na rotina do RH."}</p>
      <a href={report.cta.href}>{report.cta.label} <FiArrowRight aria-hidden="true" /></a>
      <Lines />
    </div>
    <div className="report-share">
      <p>Compartilhar artigo</p>
      <div>
        <a href={`https://wa.me/?text=${encodeURIComponent(article.title)}%20${url}`} aria-label="Compartilhar no WhatsApp" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} aria-label="Compartilhar no LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        <CopyText text={canonical} />
      </div>
    </div>
  </aside>;
}

export function MagazineArticle({ article, canonical, report }: Props) {
  const { title, slug } = article;
  const art = artFor(slug);
  const accent = art?.accent && title.endsWith(art.accent) ? art.accent : "";
  const pilot = slug === chamados.slug;
  const updatedAt = modifiedOn(slug);
  const style = { "--focus": (art?.focus ?? 50) + "%" } as CSSProperties;
  return <article className={pilot ? "report" : "report report-edition"} style={style}>
    <header className={art?.aligned ? "report-cover report-cover-framed" : "report-cover"}>
      <img src={preview(article).image} srcSet={pilot ? `/images/editorial/chamados-rh-capa-sm.webp 960w, ${chamados.image} 1817w` : undefined}
        sizes={pilot ? "(max-width: 670px) 144vw, 100vw" : undefined} alt={art?.alt || title} width="1817" height="866" fetchPriority="high" />
      <div className="report-wrap">
        <h1>{pilot ? <>Como reduzir os <br />chamados sobre <br /><em>benefícios no RH</em></> :
          accent ? <>{title.slice(0, -accent.length)}<em>{accent}</em></> : title}</h1>
        <div className="report-byline">
          <span><FiUser aria-hidden="true" />Por Gestão de Benefícios</span>
          <span><FiClock aria-hidden="true" />{report.minutes} min de leitura</span>
        </div>
      </div>
    </header>
    <ReadingProgress />
    <div className="report-grid report-wrap">
      <div className="report-body">
        <p className="report-intro">{report.lead}</p>
        {report.intro && <p><RichText text={report.intro} /></p>}
        <details className="report-toc report-mobile">
          <summary>Neste artigo <FiChevronDown aria-hidden="true" /></summary><ArticleIndex sections={report.sections} />
        </details>
        {pilot ? <ChamadosArticle /> : <PracticalArticle report={report} slug={slug} />}
        {report.referenceLinks.length > 0 && <div className="report-sources">
          <h3>Fontes e referências</h3>
          {report.referenceLinks.map(({ href, label }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}
        </div>}
        <p className="report-note">Atualizado em <time dateTime={updatedAt}>{new Date(updatedAt + "T12:00:00Z").toLocaleDateString("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" })}</time>. Exemplos ilustrativos. Imagens geradas por IA.</p>
      </div>
      <ArticleAside article={article} canonical={canonical} report={report} />
    </div>
    <div id="gb-permission" />
  </article>;
}
