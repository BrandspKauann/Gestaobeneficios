"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { leadAttribution, leadFormAction, prepareLeadAttempt, submitLeadForm, type LeadAttempt } from "../lib/lead-submission";

type Answers = {
  employees: number;
  suppliers: number;
  hours: number;
  process: "manual" | "partial" | "integrated";
  errors: "rare" | "sometimes" | "frequent";
  pain: "operation" | "wellbeing" | "legal" | "finance" | "cards";
};

const initial: Answers = { employees: 80, suppliers: 5, hours: 7, process: "manual", errors: "sometimes", pain: "operation" };

const painRoutes = {
  operation: { label: "Gestão integrada à folha", href: "/categorias/gestao-integrada-folha", note: "A prioridade é reduzir portais, planilhas e conferências paralelas." },
  wellbeing: { label: "Saúde e bem-estar", href: "/categorias/vale-saude-bem-estar", note: "A prioridade é ampliar acesso ao cuidado com uma estrutura proporcional ao seu cenário." },
  legal: { label: "Cuidado jurídico", href: "/categorias/beneficio-juridico", note: "A prioridade é orientar questões pessoais antes que elas consumam foco e tempo de trabalho." },
  finance: { label: "Saúde financeira", href: "/categorias/antecipacao-salarial", note: "A prioridade é criar uma saída responsável para imprevistos financeiros." },
  cards: { label: "Cartões e vales", href: "https://www.consultoriavr.com.br", note: "Esta frente é analisada pela Consultoria VR, especialista do ecossistema Hirayama." },
};

export function DiagnosticTool() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>(initial);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(false);
  const leadAttempt = useRef<LeadAttempt | null>(null);

  const result = useMemo(() => {
    const processRisk = answers.process === "manual" ? 22 : answers.process === "partial" ? 11 : 3;
    const errorRisk = answers.errors === "frequent" ? 18 : answers.errors === "sometimes" ? 9 : 2;
    const score = Math.max(12, Math.min(96, Math.round(100 - answers.suppliers * 4.5 - answers.hours * 1.25 - processRisk - errorRisk)));
    const monthlyHours = Math.round(answers.hours * 4.33);
    const hiddenCost = Math.round((monthlyHours * 72 + answers.employees * (errorRisk / 100) * 18) / 100) * 100;
    const risk = Math.min(42, Math.round(answers.suppliers * 1.7 + processRisk * .55 + errorRisk * .55));
    const level = score < 40 ? "crítico" : score < 65 ? "atenção" : "controlado";
    return { score, monthlyHours, hiddenCost, risk, level, route: painRoutes[answers.pain] };
  }, [answers]);

  function update<K extends keyof Answers>(key: K, value: Answers[K]) {
    globalThis.dispatchEvent?.(new Event('hirayama:step'));
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setSending(true);
    setError("");
    const data = new FormData(event.currentTarget);
    data.set("pagina", window.location.pathname);
    try {
      const fields = { ...Object.fromEntries(data), ...leadAttribution() };
      const attempt = prepareLeadAttempt(leadAttempt.current, fields);
      leadAttempt.current = attempt;
      await submitLeadForm("diagnostico_beneficios", attempt.submissionId, fields);
      setSent(true);
    } catch {
      setError("Não foi possível confirmar o envio. Seus dados foram mantidos. Tente novamente em instantes.");
    } finally { pending.current = false; setSending(false); }
  }

  return (
    <section className="diagnostic-tool">
      <div className="tool-head">
        <div>
          <span>{["Estrutura da empresa", "Processos e prioridades", "Resultado"][step - 1]}</span>
          <h2>{step === 1 ? "Descubra quanto sua gestão de benefícios pode estar custando." : step === 2 ? "Descubra seu potencial de melhoria em menos de 3 minutos." : "Seu resultado inicial está pronto."}</h2>
        </div>
        <div className="step-status"><b>0{step}</b><span>/ 03</span></div>
      </div>
      <div className="progress-line" role="progressbar" aria-label="Etapa do diagnóstico" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step}><i style={{ width: `${step * 33.333}%` }} /></div>

      {step === 1 && <div className="tool-grid">
        <div className="question-block">
          <label htmlFor="employees">Quantos colaboradores a empresa tem?</label>
          <div className="number-input"><input id="employees" type="number" min="1" max="100000" value={answers.employees} onChange={(e) => update("employees", Number(e.target.value))} /><span>pessoas</span></div>
        </div>
        <div className="question-block range-block">
          <label htmlFor="suppliers">Quantos fornecedores de benefícios são administrados?</label>
          <div className="range-value"><strong>{answers.suppliers}</strong><span>fornecedores</span></div>
          <input id="suppliers" type="range" min="1" max="15" value={answers.suppliers} onChange={(e) => update("suppliers", Number(e.target.value))} style={{ "--value": `${((answers.suppliers - 1) / 14) * 100}%` } as React.CSSProperties} />
          <div className="range-labels"><span>1</span><span>15+</span></div>
        </div>
        <div className="question-block range-block">
          <label htmlFor="hours">Horas semanais gastas em movimentação e conferência</label>
          <div className="range-value"><strong>{answers.hours}h</strong><span>por semana</span></div>
          <input id="hours" type="range" min="1" max="30" value={answers.hours} onChange={(e) => update("hours", Number(e.target.value))} style={{ "--value": `${((answers.hours - 1) / 29) * 100}%` } as React.CSSProperties} />
          <div className="range-labels"><span>1h</span><span>30h+</span></div>
        </div>
      </div>}

      {step === 2 && <div className="tool-grid choices-grid">
        <fieldset className="question-block"><legend>Como os dados chegam à folha?</legend>
          <Choice label="Planilhas e digitação manual" active={answers.process === "manual"} onClick={() => update("process", "manual")} />
          <Choice label="Parte integrada, parte manual" active={answers.process === "partial"} onClick={() => update("process", "partial")} />
          <Choice label="Fluxo majoritariamente integrado" active={answers.process === "integrated"} onClick={() => update("process", "integrated")} />
        </fieldset>
        <fieldset className="question-block"><legend>Com que frequência surgem ajustes?</legend>
          <Choice label="Raramente" active={answers.errors === "rare"} onClick={() => update("errors", "rare")} />
          <Choice label="Em alguns fechamentos" active={answers.errors === "sometimes"} onClick={() => update("errors", "sometimes")} />
          <Choice label="Quase todo mês" active={answers.errors === "frequent"} onClick={() => update("errors", "frequent")} />
        </fieldset>
        <fieldset className="question-block pain-choice"><legend>Qual dor mais pede atenção hoje?</legend>
          <Choice label="Operação e integração" active={answers.pain === "operation"} onClick={() => update("pain", "operation")} />
          <Choice label="Saúde e bem-estar" active={answers.pain === "wellbeing"} onClick={() => update("pain", "wellbeing")} />
          <Choice label="Questões jurídicas" active={answers.pain === "legal"} onClick={() => update("pain", "legal")} />
          <Choice label="Saúde financeira" active={answers.pain === "finance"} onClick={() => update("pain", "finance")} />
          <Choice label="Cartões, VA ou VR" active={answers.pain === "cards"} onClick={() => update("pain", "cards")} />
        </fieldset>
      </div>}

      {step === 3 && <div className="result-layout">
        <div className="result-score">
          <span>ÍNDICE DE MATURIDADE</span><div><strong>{result.score}</strong><small>/100</small></div>
          <b className={`level level-${result.level}`}>Nível {result.level}</b>
          <p>Este índice é uma estimativa inicial, não uma auditoria conclusiva.</p>
        </div>
        <div className="result-metrics">
          <article><span>ROTINA OPERACIONAL</span><strong>{result.monthlyHours}h</strong><p>estimadas por mês</p></article>
          <article><span>CUSTO OCULTO</span><strong>{result.hiddenCost.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })}</strong><p>estimativa mensal</p></article>
          <article><span>RISCO DE DIVERGÊNCIA</span><strong>{result.risk}%</strong><p>exposição estimada</p></article>
          <article className="priority-card"><span>PRÓXIMO PASSO RECOMENDADO</span><strong>{result.route.label}</strong><p>{result.route.note}</p><a href={result.route.href} rel="noreferrer" target={answers.pain === "cards" ? "_blank" : undefined}>Ver como melhorar esta frente</a></article>
        </div>
        <div className="assumptions"><b>Premissas visíveis</b><p>4,33 semanas/mês · custo-hora de RH de R$ 72 · risco ponderado por fornecedores, nível de integração e frequência de ajustes. Ajuste estas premissas em uma conversa de diagnóstico.</p></div>
        <div className="lead-panel">
          {!sent ? <><div><span>ANÁLISE PERSONALIZADA</span><h3>Quer transformar este resultado em um plano de ação?</h3><p>Receba uma leitura humana do seu cenário, com foco no que pode gerar mais impacto para a empresa.</p></div>
          <form action={leadFormAction("diagnostico_beneficios")} method="POST" onSubmit={submitLead} aria-busy={sending}>
            <input name="nome" autoComplete="name" required placeholder="Seu nome" aria-label="Seu nome" />
            <input name="empresa" autoComplete="organization" required placeholder="Empresa" aria-label="Empresa" />
            <input name="email" type="email" autoComplete="email" required placeholder="E-mail corporativo" aria-label="E-mail corporativo" />
            {Object.entries({
              tipo_formulario: "Diagnóstico geral",
              pagina: "/diagnostico",
              colaboradores: answers.employees,
              fornecedores: answers.suppliers,
              horas_semanais_rh: answers.hours,
              integracao_folha: { manual: "Planilhas e digitação manual", partial: "Parte integrada, parte manual", integrated: "Fluxo majoritariamente integrado" }[answers.process],
              frequencia_ajustes: { rare: "Raramente", sometimes: "Em alguns fechamentos", frequent: "Quase todo mês" }[answers.errors],
              prioridade: result.route.label,
              indice_maturidade: result.score,
              horas_mensais_estimadas: result.monthlyHours,
              custo_oculto_mensal_estimado_reais: result.hiddenCost,
              risco_divergencia_estimado_percentual: result.risk,
              diagnostico: `Índice ${result.score}/100; ${result.monthlyHours}h/mês; risco ${result.risk}%; prioridade ${result.route.label}`,
            }).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
            <button type="submit" className="button" disabled={sending}>{sending ? "Enviando..." : "Quero uma análise gratuita"}</button>
          </form>{error && <p role="alert">{error}</p>}</> :
          <div className="success-message"><span>✓</span><h3>Recebemos seu diagnóstico.</h3><p>No próximo contato, conversaremos sobre suas prioridades e os próximos passos mais adequados.</p></div>}
        </div>
      </div>}

      <div className="tool-actions">
        {step > 1 && <button className="back-button" onClick={() => setStep((current) => current - 1)}>Voltar</button>}
        {step < 3 && <button className="button" onClick={() => setStep((current) => current + 1)}>{step === 1 ? "Continuar" : "Calcular diagnóstico"}</button>}
      </div>
    </section>
  );
}

function Choice({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return <button type="button" aria-pressed={active} className={`choice ${active ? "active" : ""}`} onClick={onClick}><span>{active ? "✓" : ""}</span>{label}</button>;
}
