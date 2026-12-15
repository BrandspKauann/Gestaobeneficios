"use client";

import { useState } from "react";
import { FiArrowRight, FiSearch, FiX } from "react-icons/fi";
import type { Preview } from "./editorial";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

export function Library({ articles }: { articles: Preview[] }) {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("Todos");
  const topics = ["Todos", ...new Set(articles.map(item => item.topic))];
  const terms = normalize(search).split(" ");
  const filtered = articles.filter(item => {
    if (topic !== "Todos" && topic !== item.topic) return false;
    const haystack = normalize([item.title, item.category, item.topic, item.description, item.slug].join(" "));
    return terms.every(word => word && word.length <= 2 ? haystack.split(" ").includes(word) : haystack.includes(word));
  });
  const showHighlight = topic === "Todos" && !search.trim();

  return (
    <section className="shelf" aria-labelledby="shelf-title">
      <div className="shelf-intro">
        <div>
          <p className="ink-label">Base de conhecimento</p>
          <h1 id="shelf-title">Guias para administrar <em>benefícios e folha</em></h1>
        </div>
        <div className="shelf-find" role="search">
          <FiSearch size={21} aria-hidden="true" />
          <input type="search" value={search} aria-label="Buscar na base de conhecimento"
            placeholder="Buscar por tema ou palavra" onChange={e => setSearch(e.target.value)} />
          {search && <button type="button" aria-label="Limpar busca" onClick={() => setSearch("")}><FiX size={20} aria-hidden="true" /></button>}
        </div>
      </div>
      <div className="shelf-tools">
        <div role="group" aria-label="Filtrar por tema">
          {topics.map(name => <button type="button" key={name} onClick={() => setTopic(name)} aria-pressed={topic === name}>{name}</button>)}
        </div>
        <span role="status" aria-atomic="true">{filtered.length} {filtered.length === 1 ? "guia" : "guias"}</span>
      </div>
      {!filtered.length && <div className="shelf-empty">
        <h2>Nenhum guia encontrado</h2>
        <p>Tente outro termo ou escolha um tema diferente.</p>
        <button type="button" onClick={() => { setTopic("Todos"); setSearch(""); }}>Ver todos os guias <FiArrowRight aria-hidden="true" /></button>
      </div>}
      <div id="gb-permission" />
      <div className="shelf-grid">
        {filtered.map(({ title, slug, image, description, category, focus }, index) => {
          const featured = showHighlight && index === 0;
          return (
            <a key={slug} className={featured ? "shelf-feature" : "shelf-story"} href={`/artigos/${slug}`}>
              <div className="shelf-cover">
                <img src={image} style={{ objectPosition: focus + "% center" }} alt="" width="960" height="540" loading={index === 0 ? "eager" : "lazy"} fetchPriority={featured ? "high" : "auto"} />
              </div>
              <div className="shelf-copy">
                <p className="ink-label">{featured && <span>Em destaque</span>}{category}</p>
                <h2>{title}</h2>
                <p>{description}</p>
                <span className="shelf-read">Ler artigo <FiArrowRight size={18} aria-hidden="true" /></span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
