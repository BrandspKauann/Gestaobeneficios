import { Fragment } from "react";
import { artFor } from "../artigos/editorial";
import { CopyText } from "../artigos/ArticleTools";
import type { Report } from "../lib/reports";
import { BenefitsComparisonTable } from "./BenefitsComparisonArticle";
import { ArticleExample } from "./ArticleExample";

// Existing paragraphs use exact excerpts. New copy can mark emphasis inline.
// Render both as text nodes, never as HTML supplied by an article.
export function RichText({ text, marks }: { text: string; marks?: string[] }) {
  const source = (marks || []).reduce((s, mark) => s.replace(mark, "==" + mark + "=="), text);
  return <>{source.split(/(==[^=]+==|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("==")) return <mark key={i}>{part.slice(2, -2)}</mark>;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  })}</>;
}

function Resource({ tool }: { tool: NonNullable<Report["tool"]> }) {
  return <div className="report-sample">
    <div className="report-tag">Modelo para adaptar</div>
    <h3>{tool.title}</h3>
    {tool.body.map(text => <p key={text}><RichText text={text} /></p>)}
    <CopyText text={tool.body.join("\n\n").replace(/==|\*\*/g, "")} label="Copiar modelo" />
  </div>;
}

export function PracticalArticle({ slug, report }: { slug: string; report: Report }) {
  const art = artFor(slug);
  const { sections, quote, marks, tool } = report;
  return <>
    {sections.map(({ title, id, paragraphs = [], items, ordered }, index) => {
      const List = ordered ? "ol" : "ul";
      const photo = index === 1 && art && <div className="report-photo">
        <img src={art.inset} alt={art.insetAlt} width="880" height="587" loading="lazy" />
        <div>
          <p><strong>{art.caption}</strong></p>
          {paragraphs[0]?.length <= 195 && <p><RichText text={paragraphs[0]} marks={marks} /></p>}
        </div>
      </div>;
      return <section key={id} id={id}>
        <h2>{title}</h2>
        {photo}
        {paragraphs.map((text, j) => photo && j === 0 && text.length <= 195 ? null :
          <Fragment key={j}>
            <p><RichText text={text} marks={marks} /></p>
            {index === 0 && j === 0 && quote && <blockquote>{quote}</blockquote>}
          </Fragment>
        )}
        {slug === "beneficio-flexivel-ou-va-vr" && id === "criterios" && <BenefitsComparisonTable />}
        {items && items.length > 0 && <List className="report-steps">
          {items.map(item => <li key={item}><RichText text={item} /></li>)}
        </List>}
        {index === 1 && <ArticleExample slug={slug} />}
        {index === sections.length - 2 && tool && <Resource tool={tool} />}
      </section>;
    })}
  </>;
}
