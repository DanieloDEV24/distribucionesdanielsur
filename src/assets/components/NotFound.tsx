import { useId } from "react";
import { Header } from "./header";
import { Footer } from "./footer";

type QuickLink = { title: string; text: string; href: string };

const QUICK_LINKS: QuickLink[] = [
  { title: "Catálogo", text: "Cervezas, refrescos y todas nuestras bebidas.", href: "/#catalogo" },
  { title: "Servicios", text: "Hostelería, particulares, fiestas y celebraciones.", href: "/#servicios" },
  { title: "Pedir presupuesto", text: "Cuéntanos qué necesitas y te respondemos.", href: "/#contacto" },
];

export default function NotFound() {
  const clipId = useId();

  return (
    <div className="nf">
      <Header />

      <main className="nf-main">
        <div className="nf-code" role="img" aria-label="Error 404">
          <span className="nf-num">4</span>
          <svg className="nf-glass" viewBox="0 0 62 80" aria-hidden="true">
            <defs>
              <clipPath id={clipId}>
                <path d="M10 8h42l-4 64H14z" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              <rect className="nf-liquid" x="0" y="14" width="62" height="64" fill="#6a82f8" opacity=".85" />
            </g>
            <path
              d="M8 6h46l-4.5 68a4 4 0 0 1-4 3.7H16.5a4 4 0 0 1-4-3.7z"
              fill="none"
              stroke="rgba(233,238,242,.55)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
          <span className="nf-num">4</span>
        </div>

        <h1 className="nf-title">
          Esta barra está <em>vacía.</em>
        </h1>
        <p className="nf-lead">
          No hemos encontrado la página que buscas. Puede que el enlace esté roto o que la
          hayamos movido. Vuelve al inicio.
        </p>

        <div className="nf-actions">
          <a className="nf-btn nf-btn-primary" href="/">Volver al inicio</a>
        </div>

        <nav className="nf-links" aria-label="Enlaces útiles">
          {QUICK_LINKS.map((l) => (
            <a key={l.title} href={l.href}>
              <strong>{l.title}</strong>
              <span>{l.text}</span>
            </a>
          ))}
        </nav>
      </main>

      <Footer />
    </div>
  );
}