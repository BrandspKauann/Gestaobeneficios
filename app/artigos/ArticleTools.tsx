"use client";

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy, FiLink } from "react-icons/fi";

export function CopyText({ text, label }: { text: string; label?: string }) {
  const [status, setStatus] = useState<"ready" | "done" | "manual">("ready");
  const manual = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (status === "manual") {
      manual.current?.select();
    }
    if (status === "done") {
      const timer = window.setTimeout(() => setStatus("ready"), 2600);
      return () => window.clearTimeout(timer);
    }
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("done");
    } catch {
      setStatus("manual");
    }
  }
  const Icon = status === "done" ? FiCheck : label ? FiCopy : FiLink;
  return <>
    <button type="button" className={label ? "report-copy" : "report-link"} onClick={copy}
      aria-label={label || "Copiar link do artigo"} title={label || "Copiar link do artigo"}>
      <Icon aria-hidden="true" />{label}
    </button>
    <span role="status" className="report-feedback">
      {status === "done" && (label ? "Comunicado copiado!" : "Link copiado!")}
      {status === "manual" && <>Selecione e copie o texto abaixo.
        <textarea ref={manual} aria-label="Texto para copiar" rows={label ? 6 : 2} readOnly value={text} onFocus={event => event.target.select()} />
      </>}
    </span>
  </>;
}

// Keep the progress line tied to the article, independently of related stories and footer.
export function ReadingProgress() {
  const line = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = line.current?.closest("article");
    if (!root || !line.current) return;
    const element = line.current;
    const sidebar = root.querySelector<HTMLElement>(".report-aside");
    const update = () => {
      const { top, height } = root.getBoundingClientRect();
      const read = Math.min(1, Math.max(0, (window.innerHeight - top) / height));
      element.style.setProperty("--progress", String(read));
      element.classList.toggle("at-top", element.getBoundingClientRect().top <= 0);
    };
    const resize = new ResizeObserver(() => {
      if (sidebar) sidebar.style.setProperty("--rail", sidebar.offsetHeight + "px");
      update();
    });
    resize.observe(root);
    if (sidebar) resize.observe(sidebar);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="report-line" ref={line} aria-hidden="true"><span /></div>;
}
