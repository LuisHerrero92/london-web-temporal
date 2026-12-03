import React from 'react';
import "./LegalStyles.css";

export default function Cookies() {
  return (
    <div className="legalContenido">
      <h1>Política de Cookies</h1>

      <p>Última actualización: XXXXXXXXXX.</p>

      <h2>1. ¿Qué son las cookies?</h2>
      <p>
        Una cookie es un fichero que se descarga en su dispositivo al acceder a determinadas páginas web, y
        que permite a un sitio web, entre otras cosas, almacenar y recuperar información sobre los hábitos
        de navegación de un usuario o de su equipo.
      </p>

      <h2>2. ¿Qué tipo de cookies utiliza este sitio web?</h2>
      <p style={{ fontWeight: "bold" }}>Cookies técnicas</p>
      <p>
        Son aquellas que permiten al usuario la navegación por el sitio web y la utilización de las
        diferentes opciones o servicios que en él existan, como por ejemplo recordar la elección realizada
        sobre el propio aviso de cookies. Son necesarias para el funcionamiento del sitio y no requieren
        consentimiento.
      </p>
      <p style={{ fontWeight: "bold" }}>Cookies de análisis</p>
      <p>
        Permiten cuantificar el número de usuarios y realizar la medición y análisis estadístico de la
        utilización que hacen los usuarios del servicio ofertado. Requieren su consentimiento. XXXXXXXXXX
        (indicar si se usan, y cuáles).
      </p>

      <h2>3. Cookies propias y de terceros</h2>
      <p>Este sitio web utiliza cookies propias (necesarias para su funcionamiento).</p>
      <p>
        XXXXXXXXXX (indicar aquí si se usan servicios de terceros como Google Analytics, Google
        Fonts/Typekit, mapas embebidos, redes sociales, etc., y qué cookies instalan).
      </p>

      <h2>4. ¿Cómo puedo gestionar las cookies desde mi navegador?</h2>
      <p>
        Puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración de
        las opciones del navegador instalado en su equipo:
      </p>
      <p className="campoLegal">Chrome: support.google.com/chrome/answer/95647</p>
      <p className="campoLegal">Firefox: support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies</p>
      <p className="campoLegal">Safari: support.apple.com/es-es/guide/safari/sfri11471/mac</p>
      <p className="campoLegal" style={{ marginBottom: "12px" }}>Edge: support.microsoft.com/es-es/microsoft-edge</p>

      <h2>5. Aceptación de la política de cookies</h2>
      <p>
        Al pulsar "Aceptar" en el aviso de cookies mostrado al acceder al Sitio Web, usted acepta el uso de
        cookies conforme a lo descrito en esta política. Puede cambiar su decisión en cualquier momento
        borrando las cookies de su navegador.
      </p>
    </div>
  );
}
