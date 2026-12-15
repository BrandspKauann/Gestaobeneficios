type Comparison = {
  question: string;
  rows: [string, number, string][];
  note: string;
};

const comparisons: Record<string, Comparison> = {
  "pagamento-folha-grupo-empresarial-lotes-por-cnpj": {
    question: "Como os 90 pagamentos se dividem?",
    rows: [["Empresa A", 38, "38 registros"], ["Empresa B", 52, "52 registros"]],
    note: "Um arquivo com 37 e outro com 53 também somariam 90. A diferença só aparece ao conferir cada empresa.",
  },
  "orcamento-beneficios-2027-reajuste-crescimento-equipe": {
    question: "E se a filial abrir cinco meses antes?",
    rows: [["Admissão em março", 10, "10 meses"], ["Admissão em agosto", 5, "5 meses"]],
    note: "Suponha dez admissões e R$ 400 por pessoa ao mês, com cobrança integral desde a entrada. Até dezembro, a despesa do grupo seria R$ 40 mil em um cenário e R$ 20 mil no outro. Os cinco meses a mais explicam a diferença.",
  },
  "beneficios-corporativos-por-onde-comecar": {
    question: "Quem aderiu ao cartão em cada turno?",
    rows: [["Manhã · 40 de 50", 80, "80%"], ["Noite · 15 de 50", 30, "30%"]],
    note: "Na empresa toda, 55 das 100 pessoas aderiram. A média esconde a diferença de 50 pontos percentuais entre os turnos. Vale investigar o acesso à rede à noite antes de mudar o pacote de todos.",
  },
  "reajuste-plano-saude-empresarial": {
    question: "Quanto do aumento veio das inclusões?",
    rows: [["Antes · 100 pessoas", 30000, "R$ 30.000"], ["Mesmo preço · 110 pessoas", 33000, "R$ 33.000"]],
    note: "Com mensalidade hipotética de R$ 300 por pessoa, a fatura aumentou R$ 3 mil sem reajuste de preço. Em um grupo com valores diferentes, confira as inclusões e exclusões por faixa de cobrança.",
  },
  "sinistralidade-plano-saude-empresa": {
    question: "Como as duas contas chegam a números diferentes?",
    rows: [["Média simples dos trimestres", 85, "85%"], ["Relação entre os totais", 90, "90%"]],
    note: "Na conta do semestre, R$ 270 mil divididos por R$ 300 mil resultam em 90%. A média simples dá aos dois trimestres o mesmo peso, embora a receita do segundo tenha sido o dobro.",
  },
  "indicadores-rh-beneficios": {
    question: "Do público elegível à primeira aula",
    rows: [["Pessoas elegíveis", 160, "160"], ["Matrículas", 100, "100"], ["Alunos que participaram", 60, "60"]],
    note: "Cada aluno entra uma vez na última linha. As 180 presenças incluem quem voltou a outras aulas.",
  },
  "beneficios-para-empresas-em-crescimento": {
    question: "Quanto cabe na manhã de sexta?",
    rows: [["Quatro fichas", 48, "48 min"], ["Dezoito fichas", 216, "216 min"]],
    note: "A 12 minutos por ficha, dividir o lote em duas rodadas de nove ocupa 108 minutos de cada janela de duas horas.",
  },
  "custo-invisivel-beneficios": {
    question: "Onde estão os R$ 1.230 da simulação?",
    rows: [["Conferência de rotina", 780, "R$ 780"], ["Correções", 450, "R$ 450"]],
    note: "As correções já fazem parte do custo total. Somar esses R$ 450 mais uma vez duplicaria a conta.",
  },
};

export function ArticleExample({ slug }: { slug: string }) {
  if (slug === "coparticipacao-plano-saude") return <figure className="report-chart">
    <figcaption><span className="report-tag">Simulação familiar</span>Qual proposta custa menos neste mês?</figcaption>
    <p>Na proposta A, a família paga R$ 300 por mês mais R$ 50 por consulta. Na B, paga R$ 360 mais R$ 10 por consulta. Considere apenas essas duas despesas fictícias.</p>
    <dl className="report-clock">
      <div><dt>Zero</dt><dd>Sem consultas, a proposta A custa <strong>R$ 300</strong> e a B, R$ 360. A diferença a favor de A é de R$ 60.</dd></div>
      <div><dt>Duas</dt><dd>Com duas consultas, a proposta A chega a R$ 400. A B sai por <strong>R$ 380</strong> e fica R$ 20 abaixo da primeira.</dd></div>
    </dl>
    <p>Ao comparar suas propostas, substitua os valores pelos da tabela contratual e confira quais limites se aplicam.</p>
  </figure>;
  const chart = comparisons[slug];
  if (!chart) return null;
  const max = Math.max(...chart.rows.map(row => row[1]));
  return <figure className="report-chart report-comparison">
    <figcaption><span className="report-tag">Simulação</span>{chart.question}</figcaption>
    {chart.rows.map(([label, value, shown]) =>
      <div key={label}><span>{label}</span><strong>{shown}</strong>
        <i aria-hidden="true" style={{ width: (value / max * 100) + "%" }} />
      </div>)}
    <p>{chart.note}</p>
  </figure>;
}
