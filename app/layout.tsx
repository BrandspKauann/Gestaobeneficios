import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./sections.css";
import "./library.css";
import "./diagnostics.css";
import "./home.css";
import "./artigos/magazine.css";
import "./sobre-o-metodo/method.css";

const googleAnalyticsId = "G-2KSF7X3CDQ";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "www.gestaobeneficios.com.br";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const requestBase = new URL(`${protocol}://${host}`);
  const title = "Consultoria em benefícios corporativos para RH e financeiro";
  const description = "Revise custos, adesão e atendimento dos benefícios da sua empresa. Faça um diagnóstico gratuito e descubra por onde começar a revisão.";

  return {
    metadataBase: requestBase,
    title: { default: title, template: "%s | Gestão de Benefícios" },
    description,
    alternates: { canonical: "https://www.gestaobeneficios.com.br/" },
    applicationName: "Gestão de Benefícios by Hirayama",
    manifest: "/site.webmanifest",
    openGraph: { title, description, type: "website", siteName: "Gestão de Benefícios", url: "https://www.gestaobeneficios.com.br/", images: [{ url: new URL("/og.png", requestBase).toString(), width: 1200, height: 630, alt: "Gestão de benefícios sem achismo" }] },
    twitter: { card: "summary_large_image", title, description, images: [new URL("/og.png", requestBase).toString()] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${googleAnalyticsId}');
            `,
          }}
        />
      </head>
      <body>
        {children}
        <script defer src="/behavior-v1.js" />
        <Analytics />
      </body>
    </html>
  );
}
