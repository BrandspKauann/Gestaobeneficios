import type { Metadata } from "next";
import { FiShield } from "react-icons/fi";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { DiagnosticTool } from "../components/DiagnosticTool";

export const metadata: Metadata = {
  title: "Diagnóstico gratuito de benefícios para empresas",
  description: "Responda a seis perguntas sobre a rotina do RH e identifique onde o trabalho manual mais pesa na gestão dos benefícios.",
  openGraph: { title: "Diagnóstico gratuito de benefícios para empresas", description: "Responda a seis perguntas sobre a rotina do RH e identifique onde o trabalho manual mais pesa na gestão dos benefícios.", url: "https://www.gestaobeneficios.com.br/diagnostico" }, twitter: { title: "Diagnóstico gratuito de benefícios para empresas", description: "Responda a seis perguntas sobre a rotina do RH e identifique onde o trabalho manual mais pesa na gestão dos benefícios." }, alternates: { canonical: "https://www.gestaobeneficios.com.br/diagnostico" },
};

export default function DiagnosticPage() {
  return <><SiteHeader />
  <main className="benefits-diagnostic">
    <section className="diagnostic-page-hero">
      <img className="diagnosis-cover" src="/images/equipe-rh-operacao-beneficios-ai.webp" width={1500} height={1000} fetchPriority="high" alt="Equipe de RH revisa a gestão dos benefícios em uma reunião" />
      <div>
        <p className="diagnosis-label">Diagnóstico gratuito · Resultado imediato</p>
        <h1>Onde o RH perde tempo <em>com benefícios?</em></h1>
        <p>Responda seis perguntas e veja horas operacionais, custo oculto, risco de divergência e o caminho com maior potencial de impacto.</p>
      </div>
    </section>
    <div id="gb-permission" />
      <DiagnosticTool />
    <aside className="privacy-note">
      <FiShield aria-hidden="true" />
      <div><b>Seus dados, com contexto.</b><p>As respostas ficam no seu navegador. Nome e contato só são enviados se você solicitar uma leitura humana ao final.</p></div>
    </aside>
  </main>
  <SiteFooter /></>;
}
