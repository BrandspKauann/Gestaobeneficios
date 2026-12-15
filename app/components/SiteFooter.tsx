/* eslint-disable @next/next/no-html-link-for-pages -- Vinext requires document navigation across these routes. */
import { Brand } from "./SiteHeader";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ewertonhirayama",
    Icon: FaLinkedinIn,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/CorretoraHirayama",
    Icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ewertonhirayamaoficial",
    Icon: FaInstagram,
  },
  {
    label: "WhatsApp",
    href: "https://wa.link/3gwhbl",
    Icon: FaWhatsapp,
  },
];

export function SiteFooter() {
  return (
    <footer className="gb-foot">
        <div className="gb-footgrid">
          <div className="gb-footbrand">
            <Brand />
            <p>Consultoria em benefícios corporativos para RH e financeiro.</p>
            <nav aria-label="Redes sociais da Hirayama">
              {socialLinks.map(({label,href,Icon}) => <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"><Icon /></a>)}
            </nav>
          </div>
          <div>
            <b>Explore</b>
            <a href="/categorias">Categorias</a>
            <a href="/artigos">Base de conhecimento</a>
            <a href="/sobre-o-metodo">Nosso método</a>
            <a href="/para-quem-e">Para quem é</a>
          </div>
          <div>
            <b>Análises</b>
            <a href="/diagnostico">Diagnóstico gratuito</a>
            <a href="/pagamento-de-folha">Pagamento de folha</a>
            <a href="/diagnostico-folha">Diagnóstico de folha</a>
          </div>
          <div>
            <b>Entre em contato</b>
            <address>
              <strong>São Paulo / Bela Vista / SP</strong>
              <span>Referência comercial para atendimento corporativo.</span>
              <span>Matriz legal: Biritiba Mirim / Centro / SP</span>
            </address>
            <a href="mailto:contato@hirayamacorretora.com.br">contato@hirayamacorretora.com.br</a>
            <div className="footer-phones">
              <a href="tel:+551146922643">(11) 4692-2643</a>
              <span aria-hidden="true">/</span>
              <a href="https://wa.link/3gwhbl" target="_blank" rel="noreferrer">(11) 9-3802-0789</a>
            </div>
          </div>
        </div>
        <div className="gb-footline">
          <span>© 2026 Gestão de Benefícios · Ecossistema Hirayama</span>
          <span>Conteúdo informativo. A recomendação depende de diagnóstico individual.</span>
          <a href="https://www.hirayamacorretora.com.br/politica-de-privacidade/" target="_blank" rel="noreferrer">Política de privacidade</a>
        </div>
      </footer>

  );
}
