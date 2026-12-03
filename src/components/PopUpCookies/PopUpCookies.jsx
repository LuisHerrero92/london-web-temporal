import React, { useState } from 'react';
import { motion } from "framer-motion";
import "./PopUpCookiesStyles.css";

export default function PopUpCookies({ onGuardar }) {
  const [marketing, setMarketing] = useState(true);

  const guardarYcerrar = (marketingFinal) => {
    const consentimiento = {
      tecnicas: true,
      marketing: marketingFinal,
      fecha: new Date().toISOString(),
    };
    localStorage.setItem("consentimientoCookies", JSON.stringify(consentimiento));
    onGuardar(consentimiento);
  };

  return (
    <motion.div
      className="popupCookiesOverlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="popupCookies">
        <div className="popupCookiesHeader">
          <span>INFORMACIÓN BÁSICA SOBRE COOKIES</span>
        </div>
        <div className="popupCookiesBody">
          <p>
            Utilizamos cookies propias y de terceros que nos ofrecen datos
            estadísticos y hábitos de navegación de los usuarios; esto nos
            ayuda a mejorar nuestros contenidos y servicios. Más información
            en nuestra Política de Cookies.
          </p>

          <div className="popupCookiesToggles">
            <div className="popupCookiesToggleFila">
              <span>Técnicas</span>
              <div className="toggleCookies">
                <span className="toggleOff">OFF</span>
                <span className="toggleOn toggleActivo">ON</span>
              </div>
            </div>
            <div className="popupCookiesToggleFila">
              <span>Marketing</span>
              <div className="toggleCookies">
                <button
                  type="button"
                  className={`toggleOff ${!marketing ? "toggleActivo" : ""}`}
                  onClick={() => setMarketing(false)}
                >
                  OFF
                </button>
                <button
                  type="button"
                  className={`toggleOn ${marketing ? "toggleActivo" : ""}`}
                  onClick={() => setMarketing(true)}
                >
                  ON
                </button>
              </div>
            </div>
          </div>

          <div className="popupCookiesBotones">
            <button
              type="button"
              className="botonRechazarCookies"
              onClick={() => guardarYcerrar(false)}
            >
              RECHAZAR COOKIES
            </button>
            <button
              type="button"
              className="botonAceptarCookies"
              onClick={() => guardarYcerrar(marketing)}
            >
              ACEPTAR COOKIES
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
