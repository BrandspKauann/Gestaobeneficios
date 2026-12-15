import type { ArticleGuide } from "../lib/article-guides";

export function PracticalArticle({ guide }: { guide: ArticleGuide }) {
  return (
    <>
      {guide.sections.map(section => (
        <section id={section.id} key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.items && (section.ordered
            ? <ol>{section.items.map(item => <li key={item}>{item}</li>)}</ol>
            : <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>)}
          {section.sources && <div className="article-guide-sources">
            <span>Referências oficiais</span>
            {section.sources.map(source => <a key={source.href} href={source.href} target="_blank" rel="noreferrer">{source.label}</a>)}
          </div>}
        </section>
      ))}
      <section className="read-invite">
        <h2>{guide.cta.title}</h2>
        <p>{guide.cta.text}</p>
        <a className="button" href={guide.cta.href}>{guide.cta.label}</a>
      </section>
    </>
  );
}
