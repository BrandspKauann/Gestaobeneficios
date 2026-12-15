/* eslint-disable @next/next/no-html-link-for-pages -- Vinext uses document navigation. */
import { FiArrowRight, FiChevronDown, FiClock, FiUser } from "react-icons/fi";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { chamados } from "../lib/chamados";
import { CopyText, ReadingProgress } from "./ArticleTools";

const { sections, cta } = chamados;
const [notice, date, writing, example, result] = sections;
const sample = [
  "Vale-refeição de maio",
  "29 de abril, até as 10h — previsão de crédito para quem entrou na empresa até 20 de abril. Hoje, dia 28, você ainda conta apenas com o saldo anterior.",
  "Entrou depois de 20 de abril? A data do seu primeiro crédito está no e-mail de boas-vindas.",
  "Para conferir o crédito, abra o extrato no aplicativo do cartão. Se o prazo informado para você passar e o valor ainda não aparecer, abra um chamado no Portal do RH, em Benefícios → Crédito ausente.",
];

const [creditTime, details] = sample[1].split(" — ");

function ArticleIndex() {
  return <nav aria-label="Seções do artigo">
    <ol>{sections.map(section => <li key={section.id}>
      <a href={`#${section.id}`}>{section.title}</a>
    </li>)}</ol>
  </nav>;
}

function Lines() {
  return <svg className="report-waves" viewBox="0 0 300 84" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".85">
    {Array.from({ length: 8 }, (_, i) =>
      <path key={i} d={`M -12 ${i * 9} C 86 ${72 + i * 5}, 128 ${-12 + i * 7}, 215 ${94 + i * 3}`} />)}
  </svg>;
}

function ArticleAside({ canonical }: { canonical: string }) {
  const url = encodeURIComponent(canonical);
  return <aside className="report-aside" aria-label="Leitura e compartilhamento">
    <div className="report-toc report-desktop"><h2>Neste artigo</h2><ArticleIndex /></div>
    <div className="report-promo">
      <Lines />
      <h2><em>Onde o RH</em> perde tempo?</h2>
      <p>{cta.text}</p>
      <a href={cta.href}>{cta.label} <FiArrowRight aria-hidden="true" /></a>
      <Lines />
    </div>
    <div className="report-share">
      <p>Compartilhar artigo</p>
      <div>
        <a href={`https://wa.me/?text=${encodeURIComponent(chamados.title)}%20${url}`} aria-label="Compartilhar no WhatsApp" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} aria-label="Compartilhar no LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        <CopyText text={canonical} />
      </div>
    </div>
  </aside>;
}

export function ChamadosArticle({ canonical }: { canonical: string }) {
  return <article className="report">
    <header className="report-cover">
      <img src={chamados.image} srcSet={`/images/editorial/chamados-rh-capa-sm.webp 960w, ${chamados.image} 1817w`}
        sizes="(max-width: 670px) 144vw, 100vw" alt={chamados.imageAlt} width="1817" height="866" fetchPriority="high" />
      <div className="report-wrap">
        <h1>Como reduzir os <br />chamados sobre <br /><em>benefícios no RH</em></h1>
        <div className="report-byline">
          <span><FiUser aria-hidden="true" />Por Gestão de Benefícios</span>
          <span><FiClock aria-hidden="true" />5 min de leitura</span>
        </div>
      </div>
    </header>
    <ReadingProgress />
    <div className="report-grid report-wrap">
      <div className="report-body">
        <p className="report-intro">Uma pergunta na hora do almoço revela o que faltou no comunicado do vale-refeição.</p>
        <p>Antes de responder pela décima vez quando o vale vai cair, releia o aviso que a equipe recebeu. Imagine que você tem dez minutos para escolher onde almoçar e o saldo do cartão só dá para um café. O aviso responde à pergunta mais urgente? <mark>Quando o saldo estará disponível?</mark></p>
        <details className="report-toc report-mobile">
          <summary>Neste artigo <FiChevronDown aria-hidden="true" /></summary><ArticleIndex />
        </details>
        <section id={notice.id}>
          <h2>{notice.title}</h2>
          <p>Na cena fictícia, são 11h40 de 28 de abril. Duas colegas escolhem onde almoçar. Uma confere o saldo no aplicativo e escreve ao RH.</p>
          <blockquote>Já dá para almoçar hoje com o vale de maio?</blockquote>
        </section>
        <section id={date.id}>
          <h2>{date.title}</h2>
          <div className="report-photo">
            <img src="/images/editorial/chamados-rh-celular.webp" alt="Uma das colegas consulta o celular antes de fazer o pedido." width="880" height="587" loading="lazy" />
            <div>
              <p><strong>Informe a <mark>previsão de crédito</mark> e o canal de atendimento.</strong></p>
              <p>O RH enviou o pedido em 28 de abril. A previsão de crédito era dia 29, até as 10h. Para o almoço do dia 28, as duas só podiam contar com o saldo anterior.</p>
            </div>
          </div>
          <p>A colega encontra o e-mail que chegou de manhã e lê em voz alta. <q>Em 28 de abril, concluímos o pedido de vale-refeição referente a maio. Em caso de dúvidas, procure o RH.</q></p>
          <p>Agora dá para entender por que a analista já respondeu à mesma pergunta três vezes naquela manhã. Ela informou quando terminou a parte dela. Quem vai pagar o almoço precisa saber quando poderá usar o cartão.</p>
          <p>Abra o <a href="/artigos/calendario-beneficios-2027-creditos-conferencias-renovacoes">calendário de benefícios</a> e procure essas duas datas. Se a planilha termina na coluna “Pedido enviado”, já há uma pista de por que a dúvida volta todo mês. Falta registrar a informação que a analista guarda de cabeça.</p>
          <p>Antes de anunciar um horário, confira a previsão com a operadora. Se ela confirmou apenas o recebimento do pedido, diga que a data de crédito está em aberto. Informe onde e a que horas o RH vai atualizar o aviso, mesmo que ainda esteja à espera de uma resposta.</p>
        </section>
        <section id={writing.id}>
          <h2>{writing.title}</h2>
          <p>Comece pelas perguntas do último fechamento. Leia algumas delas sem olhar a categoria que receberam no sistema. Sob o mesmo assunto, “vale-refeição”, podem estar três pedidos bem diferentes.</p>
          <p><strong>“Já posso usar?”</strong> pede uma data. <strong>“Entrei na segunda, recebo junto com o pessoal?”</strong> pede uma explicação sobre quem está incluído. As duas respostas cabem no mesmo comunicado.</p>
          <p>Já para responder a <strong>“Por que recebi só metade do valor?”</strong>, alguém precisa conferir o pedido daquela pessoa. Se a resposta depende de abrir um cadastro, indique como pedir a conferência individual. Poupe o leitor de percorrer uma lista de possíveis motivos para um valor menor e ter de adivinhar qual deles se aplica ao seu caso.</p>
          <p>Verifique também as orientações que os recém-contratados receberam <a href="/artigos/beneficios-admissao-colaborador-primeiro-dia">no primeiro dia de trabalho</a>. Na empresa do exemplo, quem entrou depois de 20 de abril recebe o primeiro crédito em separado. Antes de recomendar a consulta ao e-mail de boas-vindas, abra a versão enviada e confira se a data aparece ali.</p>
        </section>
        <section id={example.id}>
          <h2>{example.title}</h2>
          <p>Com os prazos em mãos, o RH poderia enviar esta mensagem na manhã de 28 de abril. Para usá-la na sua empresa, ajuste as datas, o público e o caminho de atendimento.</p>
          <div className="report-sample">
            <div className="report-tag">Modelo de comunicado</div>
            <h3>{sample[0]}</h3>
            <p><mark>{creditTime}</mark> — {details}</p>
            <p>{sample[2]}</p>
            <p>{sample[3]}</p>
            <CopyText text={sample.join("\n\n")} label="Copiar comunicado" />
          </div>
          <p>Faça o caminho indicado no último parágrafo usando o perfil de funcionário. Se a opção “Crédito ausente” só aparece para quem administra o portal, você acaba de encontrar a próxima dúvida que chegaria ao RH.</p>
          <h3>O que muda entre as 9h e as 11h?</h3>
          <p>Mostre o aviso a um colega de outro setor. Peça que ele imagine que trabalha na empresa há um ano e que o crédito ainda não apareceu no aplicativo em 29 de abril. O que ele faria em cada horário?</p>
          <dl className="report-clock">
            <div><dt>9h</dt><dd><strong>Ainda está dentro do prazo.</strong> Quem leu a previsão sabe que pode conferir o extrato novamente às 10h.</dd></div>
            <div><dt>11h</dt><dd><strong>O prazo já passou.</strong> Se o valor continua ausente, é hora de abrir um chamado para o RH verificar o pedido.</dd></div>
          </dl>
          <p>Se a resposta mudar de “vou esperar” para “vou abrir um chamado”, o prazo ficou claro. Repita o teste com alguém que entrou no dia 23. Dessa vez, a pergunta é onde procurar a data do primeiro crédito.</p>
        </section>
        <section id={result.id}>
          <h2>{result.title}</h2>
          <p>Compare dois fechamentos em que o aviso saiu com a mesma antecedência. Do envio até o horário previsto para o crédito, conte quantas pessoas incluídas no pedido perguntaram pela data. Use os mesmos canais nos dois meses e <strong>conte cada pessoa uma vez</strong>, mesmo que ela tenha escrito no chat e no portal.</p>
          <p>Para comparar grupos de tamanhos diferentes, divida o número de pessoas que perguntaram pela data pelo total de pessoas incluídas no pedido. Multiplique por 100.</p>
          <figure className="report-chart">
            <figcaption><span className="report-tag">Simulação</span>Quantas pessoas perguntaram pela data?</figcaption>
            <div><span>Primeiro mês · 8 de 200</span><strong>4 em 100</strong></div>
            <div><span>Segundo mês · 6 de 300</span><strong>2 em 100</strong></div>
          </figure>
          <p>Nesse exemplo, a proporção caiu pela metade. Antes de atribuir a queda ao novo texto, pergunte aos líderes de turno se os funcionários passaram a procurá-los diretamente.</p>
          <p>No próximo fechamento, reserve uma contagem à parte para quem ficou sem crédito depois do horário previsto. Às 11h do dia 29, uma mensagem dessas pode ser o primeiro alerta de que algo deu errado com o pedido. <strong>É justamente o chamado que o RH precisa receber.</strong></p>
        </section>
        <p className="report-note">Atualizado em <time dateTime={chamados.updatedAt}>15 de dezembro de 2026</time>. Situações e números ilustrativos. Imagens geradas por IA.</p>
      </div>
      <ArticleAside canonical={canonical} />
    </div>
    <div id="gb-permission" />
  </article>;
}
