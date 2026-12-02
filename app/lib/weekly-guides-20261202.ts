import type { ArticleGuide } from "./article-guides";

export const weeklyGuides20261202: ArticleGuide[] = [
{
  "slug": "retorno-bancario-folha-pagamento-conferencia",
  "title": "Retorno bancário da folha de pagamento: como conferir os créditos",
  "description": "Entenda a diferença entre remessa aceita, crédito confirmado e pagamento rejeitado. Veja como RH e Financeiro podem tratar divergências na folha.",
  "category": "Folha de pagamento",
  "focus": "conferência de pagamentos e tratamento de divergências",
  "checklist": [],
  "publishedAt": "2026-12-02",
  "updatedAt": "2026-12-02",
  "image": "/images/editorial/retorno-bancario-folha-pagamento-conferencia.webp",
  "imageAlt": "Duas pessoas conferem documentos ao lado de um notebook em uma mesa de escritório.",
  "sections": [
    {
      "id": "status-do-pagamento",
      "title": "A folha foi enviada. O que, de fato, foi pago?",
      "paragraphs": [
        "O Departamento Pessoal concluiu a folha, o Financeiro enviou o arquivo ao banco e o sistema mostrou que a remessa foi recebida. Mesmo assim, a equipe ainda precisa saber o que aconteceu com cada crédito. Se uma pessoa procura o RH dizendo que o pagamento não entrou, o protocolo de envio, sozinho, não responde à pergunta.",
        "O arquivo de retorno, ou o registro equivalente na plataforma contratada, permite acompanhar o processamento. A documentação do Sicredi, por exemplo, descreve ocorrências para créditos confirmados e operações rejeitadas. A nomenclatura, o horário de disponibilização e as etapas variam por instituição. Consulte a documentação do seu convênio antes de decidir qual mensagem encerra um pagamento."
      ],
      "sources": [
        {
          "label": "Sicredi: documentação do arquivo de folha CNAB 240",
          "href": "https://developers.sicredi.com.br/public/docs/getting-started-cnabs-240-payroll"
        }
      ]
    },
    {
      "id": "conferir-por-lote",
      "title": "Compare pagamentos, não apenas o total da folha",
      "paragraphs": [
        "Comece pela versão da folha que foi aprovada e pelo identificador da remessa enviada. Compare os créditos previstos com o retorno da mesma competência. O número total de registros ajuda a perceber uma diferença, mas são os estados e os valores de cada registro que mostram onde ela ocorreu.",
        "Imagine uma empresa com 80 pagamentos previstos. O retorno confirma 78, mostra um crédito ainda pendente e identifica uma rejeição. O Financeiro consegue dar baixa nos confirmados e acompanhar o pendente pelo canal bancário. O RH fica com uma ocorrência concreta para apurar. Tratar os dois casos como se fossem rejeições aumenta o risco de reenviar um crédito ainda em processamento."
      ]
    },
    {
      "id": "ocorrencia-em-aberto",
      "title": "Uma divergência precisa de responsável e prazo de retorno",
      "paragraphs": [
        "O registro interno pode indicar o lote, o estado da ocorrência, quem está em contato com a instituição e quando haverá nova conferência. Se o motivo envolve cadastro, envolva quem pode corrigir o dado no sistema de origem. Se o estado ainda é incerto, valide o retorno com a instituição antes de aprovar nova remessa.",
        "Ao falar com a pessoa afetada, compartilhe o que foi confirmado e combine uma atualização. Número de conta, documento e comprovante individual ficam nos canais autorizados. A equipe consegue acompanhar quantos casos estão em aberto sem colocar dados de colaboradores em grupos de mensagens."
      ]
    },
    {
      "id": "rotina-de-conferencia",
      "title": "A melhor hora para testar a conferência é antes do próximo fechamento",
      "paragraphs": [
        "Em dezembro, o calendário do 13º salário torna a passagem entre Departamento Pessoal e Financeiro especialmente importante. Combine como identificar cada lote, como guardar as confirmações e quem atua na ausência de quem costuma cuidar do retorno. Use o calendário e os manuais aplicáveis à empresa para definir datas.",
        "Se a rotina exige abrir várias telas para comprovar um único pagamento, vale registrar esse esforço. Ele entra na comparação de instituições e de alternativas para organizar a folha. Em uma conversa sobre diagnóstico, leve exemplos agregados: quantas ocorrências aparecem, quanto tempo levam para fechar e onde a equipe perde visibilidade."
      ],
      "sources": [
        {
          "label": "Ministério do Trabalho e Emprego: dúvidas sobre o 13º salário",
          "href": "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/proteja/duvidas-frequentes/perguntas-frequentes"
        }
      ]
    }
  ],
  "relatedSlugs": [
    "mudanca-instituicao-folha-transicao-primeiro-pagamento",
    "folha-pagamento-trocar-instituicao-ou-renegociar"
  ],
  "cta": {
    "title": "Sua equipe consegue confirmar cada crédito no dia da folha?",
    "text": "O diagnóstico ajuda a examinar a rotina atual, identificar etapas com retrabalho e preparar as perguntas para conversar com a instituição.",
    "label": "Conhecer o diagnóstico de folha",
    "href": "/diagnostico-folha"
  }
}
];
