"use client";

import { useState } from "react";
import { LuArrowUpRight, LuMoveRight } from "react-icons/lu";

type PriorityItem = { href: string; name: string; question: string; photo: string; alt: string; detail: string };

export function Priority({ items }: { items: PriorityItem[] }) {
  const [current, setCurrent] = useState(0);
  const item = items[current];
  return <section className="gb-wrap gb-priority">
    <div>
      <p className="gb-label">Categorias de benefícios</p>
      <h2>O que merece <br /><em>atenção agora?</em></h2>
      <p className="gb-sub">Escolha o tema mais presente nas conversas entre o RH e a sua equipe.</p>
      <div className="gb-picker">
        {items.map(({name}, i) => <button type="button" key={name} onClick={() => setCurrent(i)}
          aria-controls="gb-scene" aria-pressed={current === i}>
          <span>0{i+1}</span>{name}<LuMoveRight />
        </button>)}
      </div>
    </div>
    <a className="gb-scene" id="gb-scene" href={item.href} aria-live="polite">
      <img key={item.photo} loading="lazy" src={item.photo} alt={item.alt} />
      <div>
        <h3>{item.question}</h3>
        <p>{item.detail}</p>
        <span>Explorar {item.name.toLocaleLowerCase("pt-BR")} <LuArrowUpRight /></span>
      </div>
    </a>
  </section>;
}
