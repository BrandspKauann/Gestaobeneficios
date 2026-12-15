import type { ReactNode } from "react";
import { FiArrowRight } from "react-icons/fi";

type CoverProps = {
  label: string;
  title: ReactNode;
  intro: string;
  image: string;
  alt: string;
  children?: ReactNode;
};

export function SectionCover({ label, title, intro, image, alt, children }: CoverProps) {
  return (
    <><section className="gbx-cover">
      <img src={image} alt={alt} fetchPriority="high" width={1344} height={896} />
      <div className="gbx-wrap">
        <div className="gbx-copy">
          <p className="gbx-label">{label}</p>
          <h1>{title}</h1>
          <p className="gbx-lead">{intro}</p>
          {children}
        </div>
      </div>
    </section>
    <div id="gb-permission" /></>
  );
}

export function DiagnosisBanner({ children, label = "Diagnóstico gratuito", intro }: {
  children: ReactNode;
  label?: string;
  intro?: string;
}) {
  return (
    <section className="gbx-cta">
      <div className="gbx-wrap">
        <div>
          <p className="gbx-label">{label}</p>
          <h2>{children}</h2>
          {intro && <p className="gbx-lead">{intro}</p>}
        </div>
        <a className="gbx-button" href="/diagnostico">
          Fazer diagnóstico gratuito <FiArrowRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
