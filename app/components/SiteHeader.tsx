"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- Vinext requires document navigation across these routes. */
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const links = [
  ["/categorias", "Categorias"],
  ["/artigos", "Biblioteca"],
  ["/sobre-o-metodo", "Nosso método"],
  ["/para-quem-e", "Para quem é"],
];

export function Brand() {
  return <a className="brand" href="/" aria-label="Gestão de Benefícios by Hirayama — início">
    <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
    <span className="brand-copy">
      <span className="brand-name"><strong>Gestão</strong> de Benefícios</span>
      <small className="brand-signature">by Hirayama</small>
    </span>
  </a>;
}

export function SiteHeader() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  const nav = links.map(([href, title]) => <a key={href} href={href} aria-current={path === href ? "page" : path?.startsWith(href + "/") ? "location" : undefined}>{title}</a>);
  return (
    <header className="gb-head">
      <Brand />
      <nav className="gb-links" aria-label="Navegação principal">{nav}</nav>
      <a className="gb-start" href="/diagnostico">Diagnóstico gratuito</a>
      <details ref={menu} className="gb-menu">
        <summary aria-label="Menu de navegação"><span /><span /></summary>
        <nav aria-label="Menu para celular">
          {nav}
          <a href="/pagamento-de-folha">Pagamento de folha</a>
          <a href="/diagnostico">Diagnóstico gratuito</a>
        </nav>
      </details>
    </header>
  );
}
