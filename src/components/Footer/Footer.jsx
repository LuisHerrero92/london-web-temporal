import React from 'react';
import { Link } from 'gatsby';
import "./FooterStyles.css";

export default function Footer({ footerCarta = false }) {
  return (
    <>
      {footerCarta && (
        <div className="cartaFooterSuperior">
          <p className="cartaFooterTexto">DE AQUÍ, PARA ARRIBA.<br/>(EN TODOS LOS SENTIDOS)</p>
          <button
            className="botonArriba"
            aria-label="Volver arriba"
            onClick={() => document.querySelector(".mainCardContainer")?.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <svg width="67" height="68" viewBox="0 0 67 68" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.8262 6.55469L48.8125 6.55469L64.3418 34L48.8125 61.4453L17.8262 61.4453L2.29687 34L17.8262 6.55469Z" stroke="var(--blancoCrudo)" strokeWidth="4"/>
              <path d="M35.4139 18.9859C34.6329 18.2048 33.3665 18.2048 32.5855 18.9859L19.8576 31.7138C19.0765 32.4949 19.0765 33.7612 19.8576 34.5422C20.6386 35.3233 21.9049 35.3233 22.686 34.5422L33.9997 23.2285L45.3134 34.5422C46.0944 35.3233 47.3608 35.3233 48.1418 34.5422C48.9229 33.7612 48.9229 32.4949 48.1418 31.7138L35.4139 18.9859ZM33.9997 47.6001L35.9997 47.6001L35.9997 20.4001L33.9997 20.4001L31.9997 20.4001L31.9997 47.6001L33.9997 47.6001Z" fill="var(--blancoCrudo)"/>
            </svg>
          </button>
        </div>
      )}
      <footer className={`contactFooter ${footerCarta ? "footerCarta" : ""}`}>
        <nav className="footerLinks">
          <span>©2026</span>
          <Link to="/aviso-legal" className="footerLinkBoton">LEGAL</Link>
          <Link to="/cookies" className="footerLinkBoton">COOKIES</Link>
          <Link to="/privacidad" className="footerLinkBoton">PRIVACIDAD</Link>
        </nav>
      </footer>
    </>
  );
}
