import type { ArticleGuide } from "./article-guides";

export const weeklyGuides20261209: ArticleGuide[] = [
  {
    "slug": "pagamento-folha-grupo-empresarial-lotes-por-cnpj",
    "title": "Pagamento de folha em grupo empresarial: como separar lotes por CNPJ",
    "description": "Organize conta de débito, responsável, aprovação e conferência dos lotes de pagamento de folha em um grupo com mais de um CNPJ.",
    "category": "Folha de pagamento",
    "focus": "separação e conferência de lotes por empresa",
    "checklist": [],
    "publishedAt": "2026-12-09",
    "updatedAt": "2026-12-09",
    "image": "/images/editorial/pagamento-folha-grupo-empresarial-lotes-por-cnpj.webp",
    "imageAlt": "Profissional confere planilhas impressas em duas pranchetas ao lado de um notebook.",
    "sections": [
      {
        "id": "origem-do-lote",
        "title": "A tesouraria pode ser centralizada, mas precisa reconhecer a origem de cada lote",
        "paragraphs": [
          "O Departamento Pessoal fecha a folha de duas empresas do mesmo grupo. A tesouraria recebe os arquivos na mesma manhã e encontra valores próximos. Se o nome dos arquivos só indica a competência, a equipe precisa abrir planilhas e voltar ao sistema para saber qual empresa gerou cada lote. A conferência começa antes do login no portal bancário.",
          "Organize o registro pelo CNPJ que aparece no fechamento aprovado e confirme a conta, o convênio e o canal configurado para a operação. Se houver uma configuração centralizada no grupo, exija uma associação verificável entre o envio, quem autorizou e a folha de cada empresa. A configuração precisa refletir o contrato e o fluxo aceito pela instituição.",
          "O Banco Central explica que, quando o pagamento é organizado por conta-salário, o empregador contrata a prestação do serviço. A Febraban publica o modelo CNAB 240 para a troca de arquivos. Confirme no manual da instituição qual versão, modalidade e validações se aplicam ao seu convênio antes de preparar um envio."
        ],
        "sources": [
          {
            "label": "Banco Central: conta-salário e portabilidade de salário",
            "href": "https://www.bcb.gov.br/meubc/faqs/s/conta-salario-e-portabilidade-de-salario"
          },
          {
            "label": "Febraban: layouts, incluindo o CNAB 240",
            "href": "https://portal.febraban.org.br/pagina/3425/33/pt-br/layout-febraban"
          }
        ]
      },
      {
        "id": "referencia-da-aprovacao",
        "title": "Dê ao aprovador a mesma referência usada no fechamento",
        "paragraphs": [
          "Antes da aprovação, preserve o resumo da folha fechada e uma referência única da versão do arquivo. Quem gera o lote confere CNPJ de origem, competência, quantidade e valor total com esse resumo. Quem aprova verifica a empresa, a conta vinculada ao envio e os mesmos totais. Se o fluxo só permite à segunda pessoa ver o valor agregado, descubra como garantir que ela valida o lote correto.",
          "Em um exemplo fictício, a Empresa A tem 38 pagamentos e a Empresa B tem 52. Um painel central mostra 90 registros. A tesouraria precisa conseguir abrir o detalhe de cada lote e comparar os dois subconjuntos com as respectivas folhas. Se falta a separação, um volume a mais em uma empresa pode esconder um volume a menos na outra."
        ]
      },
      {
        "id": "versao-e-reenvio",
        "title": "Separe os lotes refeitos antes que alguém reaproveite um arquivo antigo",
        "paragraphs": [
          "Quando o Departamento Pessoal corrige um fechamento, a equipe precisa identificar a nova versão e retirar a anterior da área de envio. Registre quem pediu a correção, quando ela foi aprovada e qual arquivo substituiu o lote original. Se há dúvida sobre um envio que pode estar em processamento, confirme seu estado com a instituição antes de programar outro.",
          "Guarde a referência do envio e o retorno na pasta ou sistema da empresa correspondente. Um quadro de acompanhamento pode mostrar o estado do lote sem publicar dados dos colaboradores. Restrinja os comprovantes individuais aos perfis que precisam resolver a ocorrência."
        ]
      },
      {
        "id": "demonstracao-do-fluxo",
        "title": "Peça uma demonstração para duas empresas na mesma competência",
        "paragraphs": [
          "Antes de alterar o fluxo ou renegociar o convênio, simule o fechamento de duas empresas fictícias. Uma tem dois lotes no mesmo dia e a outra precisa substituir um arquivo antes da aprovação. Veja como a plataforma separa permissões, informa a conta vinculada, identifica as versões e registra o retorno.",
          "Leve ao diagnóstico o número de CNPJs envolvidos, a frequência dos pagamentos e o ponto em que a equipe precisa recorrer a controles manuais. A comparação melhora quando o financeiro consegue dizer o que precisa provar em uma conferência e quanto trabalho leva para chegar a essa evidência."
        ]
      }
    ],
    "relatedSlugs": [
      "retorno-bancario-folha-pagamento-conferencia",
      "folha-pagamento-trocar-instituicao-ou-renegociar"
    ],
    "cta": {
      "title": "Precisa organizar a folha em mais de um CNPJ?",
      "text": "Use o diagnóstico para entender em quais etapas o financeiro perde visibilidade e preparar uma conversa com a instituição sobre o fluxo do grupo.",
      "label": "Conhecer o diagnóstico de folha",
      "href": "/diagnostico-folha"
    }
  }
];
