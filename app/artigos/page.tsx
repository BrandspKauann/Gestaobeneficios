import type { Metadata } from "next";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { Library } from "./Library";
import { preview } from "./editorial";
import { articles } from "../lib/article-data";

export const metadata: Metadata = { title: "Guias de benefícios para RH e financeiro", description: "Encontre orientações para revisar contratos, conferir a folha e planejar o custo dos benefícios da equipe.", openGraph: { title: "Guias de benefícios para RH e financeiro", description: "Encontre orientações para revisar contratos, conferir a folha e planejar o custo dos benefícios da equipe.", url: "https://www.gestaobeneficios.com.br/artigos" }, twitter: { title: "Guias de benefícios para RH e financeiro", description: "Encontre orientações para revisar contratos, conferir a folha e planejar o custo dos benefícios da equipe." }, alternates: { canonical: "https://www.gestaobeneficios.com.br/artigos" } };

export default function ArticlesPage() {
  return (
    <main>
      <SiteHeader />
      <Library articles={articles.map(preview)} />
      <SiteFooter />
    </main>
  );
}
