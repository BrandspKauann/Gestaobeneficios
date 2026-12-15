"use client";

import { useEffect, useRef, useState } from "react";
import { LuHeart, LuScale, LuCoins, LuLayers, LuMoveRight, LuPause, LuPlay } from "react-icons/lu";

const stories = [
  { name: "Saúde e bem-estar", photo: "bem-estar", Icon: LuHeart,
    title: <>Os benefícios<br />fazem diferença<br />no <em>dia a dia?</em></>,
    intro: "Veja o que sua equipe usa, o que custa e o que vale rever." },
  { name: "Cuidado jurídico", photo: "juridico", Icon: LuScale,
    title: <>Sua equipe<br />sabe a quem<br /><em>pedir ajuda?</em></>,
    intro: "Entenda como oferecer orientação jurídica com privacidade." },
  { name: "Saúde financeira", photo: "financeiro", Icon: LuCoins,
    title: <>O que ajuda<br />a organizar o<br /><em>orçamento?</em></>,
    intro: "Avalie o apoio financeiro que faz sentido para sua equipe." },
  { name: "Gestão integrada", photo: "integrada", Icon: LuLayers,
    title: <>Quanto tempo<br />o RH gasta em<br /><em>conferências?</em></>,
    intro: "Encontre retrabalho entre cadastros, fornecedores e folha." },
];

export function HomeCover() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const container = useRef<HTMLElement>(null);
  const touch = useRef<[number, number] | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => { if (motion.matches) setPaused(true); };
    reduce();
    motion.addEventListener("change", reduce);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (container.current) observer.observe(container.current);
    return () => { motion.removeEventListener("change", reduce); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!visible || paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % stories.length);
    }, 8500);
    return () => window.clearInterval(timer);
  }, [paused, visible]);

  function select(i: number) {
    setIndex((i + stories.length) % stories.length);
    setPaused(true);
  }

  return <section ref={container} aria-label="Benefícios corporativos" aria-roledescription="carrossel"
    className="gb-cover" onTouchStart={e => {
      const { clientX, clientY } = e.touches[0];
      touch.current = [clientX, clientY];
    }} onTouchEnd={e => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current[0];
      const dy = e.changedTouches[0].clientY - touch.current[1];
      if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) select(index + (dx < 0 ? 1 : -1));
      touch.current = null;
    }}>
    <div className="gb-photos" aria-hidden="true">
      {stories.map(({photo}, i) => <picture key={photo} data-current={index === i}>
        <source media="(max-width: 720px)" srcSet={`/images/home/${photo}-sm.webp`} />
        <img src={`/images/home/${photo}.webp`} alt="" fetchPriority={i === 0 ? "high" : "low"} />
      </picture>)}
    </div>
    <div className="gb-caption">
      <div className="gb-story" key={index} aria-live={paused ? "polite" : "off"}>
        <h1>{stories[index].title}</h1>
        <p>{stories[index].intro}</p>
      </div>
      <a className="gb-action" href="/diagnostico">Solicitar diagnóstico <LuMoveRight /></a>
    </div>
    <div className="gb-rail">
      {stories.map(({name, Icon}, i) => <button key={name} type="button" aria-pressed={index === i} onClick={() => select(i)}>
        <Icon strokeWidth={1.35} aria-hidden="true" />{name}
      </button>)}
      <button className="gb-motion" aria-label={paused ? "Iniciar rotação" : "Pausar rotação"} type="button"
        onClick={() => setPaused(!paused)}>{paused ? <LuPlay /> : <LuPause />}</button>
    </div>
  </section>;
}
