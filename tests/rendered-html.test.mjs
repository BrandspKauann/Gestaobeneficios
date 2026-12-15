import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("ships crawl rules and the production sitemap without blocking articles", async () => {
  const rules = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  assert.match(rules, /User-agent: \*/);
  assert.match(rules, /Allow: \//);
  assert.match(rules, /Sitemap: https:\/\/www\.gestaobeneficios\.com\.br\/sitemap\.xml/);
  assert.doesNotMatch(rules, /Disallow:\s*\//);
  const builtRules = await readFile(new URL("../dist/client/robots.txt", import.meta.url), "utf8");
  assert.equal(builtRules, rules);
});

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`https://www.gestaobeneficios.com.br${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("revised renewal and RH guides keep their URLs and render unique SEO, narrative and diagnostic links", async () => {
  const sitemapResponse = await render("/sitemap.xml");
  const sitemap = await sitemapResponse.text();
  for (const [slug, title] of [
    ["checklist-renovacao-beneficios", "Checklist para renovar contratos de benefícios"],
    ["governanca-beneficios-cfo-rh", "Benefícios corporativos: como RH e CFO avaliam propostas"],
  ]) {
    const response = await render(`/artigos/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(`<title>${title}</title>`));
    assert.equal((html.match(/<h1(?:\s[^>]*)?>/g) || []).length, 1);
    assert.ok(html.includes(`href="https://www.gestaobeneficios.com.br/artigos/${slug}"`));
    assert.ok(html.includes('"@type":"BlogPosting"'));
    const date = html.match(/<time dateTime="(\d{4}-\d{2}-\d{2})"/i)?.[1];
    assert.ok(date && date >= "2026-12-14");
    assert.ok(html.includes(`"dateModified":"${date}"`));
    assert.ok(html.includes('href="/diagnostico"'));
    assert.ok(html.includes('orcamento-beneficios-2027-reajuste-crescimento-equipe'));
    assert.ok(!html.includes("Quando o tema é"), "Targeted guidance must replace the former generic body");
    assert.equal((sitemap.match(new RegExp(`<loc>https://www.gestaobeneficios.com.br/artigos/${slug}</loc>`, "g")) || []).length, 1);
  }
});

test("server-renders the diagnostic-first homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Os benefícios<br\s*\/?>fazem diferença/);
  assert.match(html, /Solicitar diagnóstico gratuito/);
  assert.match(html, /Consultoria em benefícios corporativos para RH e financeiro/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Starter Project/);
  assert.doesNotMatch(html, /↗|→|↑|←/);
  assert.doesNotMatch(html, /↻|≠|⌁/);
  assert.match(html, /equipe-rh-operacao-beneficios-ai\.webp/);
  assert.match(html, /categoria-saude-bem-estar-ai\.webp/);
  assert.match(html, /categorias\/vale-saude-bem-estar/);
  assert.match(html, /categorias\/beneficio-juridico/);
  assert.match(html, /categorias\/antecipacao-salarial/);
  assert.match(html, /categorias\/gestao-integrada-folha/);
  assert.match(html, /Entre em contato/);
  assert.match(html, /contato@hirayamacorretora\.com\.br/);
  assert.match(html, /www\.linkedin\.com\/in\/ewertonhirayama/);
  assert.match(html, /www\.facebook\.com\/CorretoraHirayama/);
  assert.match(html, /www\.instagram\.com\/ewertonhirayamaoficial/);
  assert.match(html, /politica-de-privacidade/);
  assert.match(html, /Redes sociais da Hirayama/);
  assert.match(html, /by Hirayama/);
  assert.match(html, /<strong>Gestão<\/strong> de Benefícios/);
  assert.doesNotMatch(html, /Gestão Benefícios|gestão<\/strong>benefícios/);
  assert.match(html, /rel="icon" href="\/favicon\.ico\?[^"]+"/);
  assert.match(html, /rel="icon" href="\/icon\.png\?[^"]+"/);
  assert.match(html, /rel="apple-touch-icon" href="\/apple-icon\.png\?[^"]+"/);
  assert.match(html, /site\.webmanifest/);
  assert.match(html, /googletagmanager\.com\/gtag\/js\?id=G-2KSF7X3CDQ/);
  assert.match(html, /gtag\('config', 'G-2KSF7X3CDQ'\)/);
});

test("renders unique category metadata and FAQ schema", async () => {
  const response = await render("/categorias/beneficio-juridico");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Benefício jurídico para empresas/);
  assert.match(html, /FAQPage/);
  assert.match(html, /https:\/\/www\.gestaobeneficios\.com\.br\/categorias\/beneficio-juridico/);
  assert.match(html, /categoria-cuidado-juridico-ai\.webp/);
  assert.doesNotMatch(html, /\/og\.png/);
});

test("renders a second category with its own primary image metadata", async () => {
  const response = await render("/categorias/vale-saude-bem-estar");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Vale-saúde e bem-estar para empresas/);
  assert.match(html, /categoria-saude-bem-estar-ai\.webp/);
  assert.doesNotMatch(html, /\/og\.png/);
});

test("renders all four categories as complete editorial articles", async () => {
  const categoryRoutes = [
    ["/categorias/vale-saude-bem-estar", "Acesso real"],
    ["/categorias/beneficio-juridico", "Acesso confidencial"],
    ["/categorias/antecipacao-salarial", "Natureza do produto"],
    ["/categorias/gestao-integrada-folha", "Arquitetura"],
  ];

  for (const [pathname, uniqueContent] of categoryRoutes) {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /ENTENDA A CATEGORIA/);
    assert.match(html, /COMO FUNCIONA NA PRÁTICA/);
    assert.match(html, /CRITÉRIOS DE DECISÃO/);
    assert.match(html, /ROTEIRO DE AUDITORIA/);
    assert.match(html, new RegExp(uniqueContent));
    assert.match(html, /"@type":"Article"/);
  }
});

test("renders the interactive diagnostic route", async () => {
  const response = await render("/diagnostico");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Descubra quanto sua gestão de benefícios pode estar custando/);
  assert.match(html, /Quantos colaboradores a empresa tem/);
});

test("renders the targeted benefits comparison with unique SEO and a specialized analysis link", async () => {
  const response = await render("/artigos/beneficio-flexivel-ou-va-vr");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.equal((html.match(/<title>/g) ?? []).length, 1);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
  assert.equal((html.match(/name="description"/g) ?? []).length, 1);
  assert.match(html, /<title>VA e VR ou benefícios flexíveis\? Guia de escolha para o RH<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/www.gestaobeneficios.com.br\/artigos\/beneficio-flexivel-ou-va-vr"/);
  assert.match(html, /Compare hábitos de consumo, aceitação e controle de categorias/);
  assert.match(html, /<th scope="row">Implantação e suporte<\/th>/);
  assert.match(html, /https:\/\/www.consultoriavr.com.br\/#diagnostico/);
  assert.doesNotMatch(html, /name="robots" content="noindex/);
});

test("renders the complete payroll diagnostic landing page", async () => {
  const response = await render("/diagnostico-folha");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Quanto vale a folha da sua empresa\?/);
  assert.match(html, /O diagnóstico não parte da ideia de que mudar é sempre melhor/);
  assert.match(html, /Sou remunerado pelas instituições financeiras/);
  assert.match(html, /ewerton-hirayama\.jpg/);
  assert.match(html, /Pergunta 1 de 13/);
  assert.match(html, /FAQPage/);
  assert.doesNotMatch(html, /Porto Seguro|Santander|Itaú|Bradesco|Nubank/);
});

test("renders the transferred payroll page with destination branding and SEO", async () => {
  const response = await render("/pagamento-de-folha");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Pagamento de folha\./);
  assert.match(html, /Gestão de Benefícios by Hirayama/);
  assert.match(html, /https:\/\/www\.gestaobeneficios\.com\.br\/pagamento-de-folha/);
  assert.match(html, /BreadcrumbList/);
  assert.match(html, /FAQPage/);
  assert.match(html, /images\/pagamento-folha-rh\.webp/);
  assert.match(html, /gestao-sites-two\.vercel\.app\/api\/leads\/forms\/gestao-beneficios/);
  assert.match(html, /name="solution_kind" value="Pagamento de folha"/);
  assert.match(html, /\/diagnostico-folha/);
  assert.doesNotMatch(html, /somapay|mbdppnkr|GTM-T636X4P7|G-G9HSX541BN/i);
  assert.match(html, /Não há retorno garantido/);
  const sitemap = await render("/sitemap.xml");
  assert.match(await sitemap.text(), /www\.gestaobeneficios\.com\.br\/pagamento-de-folha/);
});

test("uses full-document links for reliable cross-route navigation", async () => {
  const files = [
    "../app/page.tsx",
    "../app/categorias/page.tsx",
    "../app/components/CategoryTemplate.tsx",
    "../app/components/DiagnosticTool.tsx",
    "../app/components/SiteHeader.tsx",
    "../app/components/SiteFooter.tsx",
    "../app/sobre-o-metodo/page.tsx",
    "../app/para-quem-e/page.tsx",
  ];
  const source = (await Promise.all(files.map((file) => readFile(new URL(file, import.meta.url), "utf8")))).join("\n");
  assert.doesNotMatch(source, /next\/link|<Link\b|<\/Link>/);
});

test("ships favicon files through the standard app metadata convention", async () => {
  const [favicon, icon, appleIcon] = await Promise.all([
    readFile(new URL("../app/favicon.ico", import.meta.url)),
    readFile(new URL("../app/icon.png", import.meta.url)),
    readFile(new URL("../app/apple-icon.png", import.meta.url)),
  ]);

  assert.ok(favicon.byteLength > 500);
  assert.ok(icon.byteLength > 5000);
  assert.ok(appleIcon.byteLength > 1000);
});

test("keeps the brand wording compact and readable", async () => {
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(styles, /\.brand-name\s*\{[^}]*word-spacing:\s*-\.08em/);
});

test("installs Vercel Web Analytics in the global layout", async () => {
  const [layout, packageJson] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /@vercel\/analytics\/next/);
  assert.match(layout, /<Analytics \/>/);
  assert.match(packageJson, /"@vercel\/analytics"/);
});

test("connects every lead form to the private Hub", async () => {
  const [endpoint, diagnostic, folha, folhaApi] = await Promise.all([
    readFile(new URL("../app/lib/lead-submission.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/DiagnosticTool.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/FolhaDiagnostic.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/api/diagnostico-folha/route.ts", import.meta.url), "utf8"),
  ]);
  const source = [endpoint, diagnostic, folha, folhaApi].join("\n");

  assert.match(endpoint, /https:\/\/gestao-sites-two\.vercel\.app\/api\/leads\/forms\/gestao-beneficios/);
  assert.match(diagnostic, /action=\{leadFormAction\("diagnostico_beneficios"\)\} method="POST"/);
  assert.match(folha, /action="\/api\/diagnostico-folha" method="POST"/);
  assert.match(folha, /fetch\("\/api\/diagnostico-folha"/);
  assert.match(folha, /name=\{field\.id\}/);
  assert.match(folhaApi, /fetch\(hubIntake/);
  assert.match(folhaApi, /receiptStatus: true/);
  assert.match(folhaApi, /\.\.\.submission\.answers/);
  assert.doesNotMatch(source, /formspree\.io|mbdppnkr|FOLHA_FORMSPREE_ENDPOINT/);
});

test("home and library preserve image navigation and the full article catalog", async () => {
  const home = await (await render("/")).text();
  for (const image of ["bem-estar","juridico","financeiro","integrada"]) {
    assert.ok(home.includes(`/images/home/${image}.webp`));
    for (const size of ["","-sm"]) {
      const bytes = await readFile(new URL(`../public/images/home/${image}${size}.webp`, import.meta.url));
      assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    }
  }
  assert.equal((home.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(home, /Pausar rotação/);
  const library = await (await render("/artigos")).text();
  const sitemap = await (await render("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>https:\/\/www\.gestaobeneficios\.com\.br(\/artigos\/[^<]+)<\/loc>/g)].map(m => m[1]);
  assert.ok(paths.length >= 30);
  for (const link of paths) assert.ok(library.includes(`href="${link}"`), link);
});

test("renders the RH feature, copyable notice and five sections at its original URL", async () => {
  const path = "/artigos/reduzir-chamados-rh-beneficios";
  const url = "https://www.gestaobeneficios.com.br" + path;
  const response = await render(path);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('<link rel="canonical" href="' + url + '"'));
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
  assert.ok(html.includes("<title>Como reduzir os chamados sobre benefícios no RH</title>"));
  assert.match(html, /"@type":"BlogPosting"/);
  assert.match(html, /"dateModified":"2026-12-15"/);
  assert.match(html, /"name":"Gestão de Benefícios"/);
  for (const anchor of ["aviso", "data", "comunicado", "exemplo", "resultado"]) {
    assert.ok(html.includes('href="#' + anchor + '"'));
    assert.equal(html.split('id="' + anchor + '"').length, 2);
  }
  for (const copy of ["Copiar comunicado", "29 de abril, até as 10h", "4 em 100", "2 em 100", 'href="/diagnostico"', "chamados-rh-celular.webp", "reduzir-chamados-rh-beneficios.webp"]) {
    assert.ok(html.includes(copy), copy);
  }
  assert.doesNotMatch(html, /Como avançar sem improviso/);
  const xml = await (await render("/sitemap.xml")).text();
  assert.equal(xml.split("<loc>" + url + "</loc>").length, 2);
  assert.match(xml.split("<loc>" + url + "</loc>")[1].split("</url>")[0], /<lastmod>2026-12-15/);
});

test("every catalog entry serves a complete, illustrated magazine article", async () => {
  const xml = await (await render("/sitemap.xml")).text();
  const pages = Array.from(xml.matchAll(/<loc>(https:\/\/www\.gestaobeneficios\.com\.br(\/artigos\/[^<]+))<\/loc>/g));
  const photos = new Set();
  const intros = new Set();
  assert.ok(pages.length >= 30);
  for (const [, url, path] of pages) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), path);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
    assert.equal((html.match(/<title>/g) || []).length, 1, path);
    assert.equal((html.match(/name="description"/g) || []).length, 1, path);
    const body = html.match(/<article class="report[^"]*"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(body, path);
    for (const marker of ["report-intro","report-line","report-toc","report-sample","report-share","report-promo","<mark>", "<blockquote>"]) {
      assert.ok(body.includes(marker), path + " " + marker);
    }
    assert.doesNotMatch(body, /Quando o tema é|Como avançar sem improviso|==|\*\*/, path);
    const imgs = [...body.matchAll(/<img\s[^>]*>/g)];
    assert.ok(imgs.length >= 2, path);
    for (const [img] of imgs) {
      assert.match(img, /alt="[^"]+"/, path);
      const src = img.match(/ src="([^"]+)"/)[1];
      const asset = await readFile(new URL("../public" + src, import.meta.url));
      assert.equal(asset.toString("ascii", 8, 12), "WEBP");
    }
    const cover = imgs[0][0].match(/ src="([^"]+)"/)[1];
    assert.ok(!photos.has(cover), "Duplicate article cover " + path);
    photos.add(cover);
    intros.add(body.match(/class="report-intro">(.*?)<\/p>/)[1]);
    const sections = [...body.matchAll(/<section id="([^"]+)"/g)].map(m => m[1]);
    assert.ok(sections.length >= 3, path);
    assert.equal(new Set(sections).size, sections.length, path);
    for (const id of sections) assert.ok(body.includes('href="#' + id + '"'), path);
    assert.equal((html.match(/class="shelf-story"/g) || []).length, 3, path);
  }
  assert.equal(intros.size, pages.length);
});

test("presents the adviser, method and knowledge base without changing destinations", async () => {
  for (const route of ["/sobre-o-metodo", "/artigos", "/artigos/checklist-renovacao-beneficios"]) {
    const response = await render(route);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes('href="/artigos"') && html.includes("Base de conhecimento"), route);
    assert.ok(!/biblioteca/i.test(html), route);
    assert.equal((html.match(/<h1(?:\s[^>]*)?>/g) || []).length, 1);
    if (route === "/sobre-o-metodo") {
      assert.ok(html.includes("Ewerton Hirayama"));
      assert.ok(html.includes('href="#etapas"') && html.includes('id="etapas"'));
      assert.ok(html.includes('href="/diagnostico"'));
      assert.equal((html.match(/<details[^>]*name="etapa"/g) || []).length, 4);
    }
  }
});
