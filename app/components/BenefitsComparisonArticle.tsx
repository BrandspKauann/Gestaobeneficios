const criteria = [
  ["Objetivo do benefício", "Verifique como alimentação e refeição atendem à rotina de trabalho.", "Identifique quais categorias fazem sentido para o time e estão previstas na política da empresa."],
  ["Perfil dos colaboradores", "Compare hábitos de refeição, deslocamento e acesso aos estabelecimentos utilizados.", "Escute públicos diferentes para entender se outras categorias serão realmente utilizadas."],
  ["Aceitação", "Confira os locais de uso de VA e VR nas regiões onde os colaboradores vivem e trabalham.", "Confira aceitação e regras de cada categoria. Um cartão com várias opções não garante uso em qualquer lugar."],
  ["Regras e governança", "Defina valores, elegibilidade e comunicação de alimentação e refeição.", "Documente categorias, limites e possibilidades de movimentação de saldo conforme o contrato e as regras aplicáveis."],
  ["Rotina do RH", "Avalie cadastro, pedidos, conciliação e atendimento a dúvidas sobre saldos.", "Avalie se a gestão conjunta simplifica a operação ou acrescenta etapas e exceções para o RH."],
  ["Implantação e suporte", "Planeje a transição de saldos, o calendário de crédito e a orientação ao colaborador.", "Valide integrações, cronograma, comunicação por categoria e canais de suporte antes de migrar."],
];

export function BenefitsComparisonTable() {
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard access to scrollable comparison.
    <div className="benefit-comparison-scroll" role="region" aria-label="Comparação de VA, VR e benefícios flexíveis" tabIndex={0}>
      <table className="benefit-comparison-table">
        <caption>VA/VR e benefícios flexíveis: perguntas para a decisão do RH</caption>
        <thead><tr><th scope="col">Critério</th><th scope="col">VA e VR</th><th scope="col">Benefícios flexíveis</th></tr></thead>
        <tbody>{criteria.map(([criterion, traditional, flexible]) => <tr key={criterion}><th scope="row">{criterion}</th><td data-label="VA e VR">{traditional}</td><td data-label="Benefícios flexíveis">{flexible}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
