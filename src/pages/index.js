import React from 'react';
import Contact from '../components/Contact/Contact';
import MainCardNew from '../components/Cartas/MainCardNew.jsx';
import PopUpCookies from '../components/PopUpCookies/PopUpCookies';
import { useSite } from '../context/SiteContext';

export default function HomePage() {
  const { data, mostrarContact, loading } = useSite();
  const [mostrarCookies, setMostrarCookies] = React.useState(false);

  React.useEffect(() => {
    if (loading) return;
    const consentimientoGuardado = localStorage.getItem("consentimientoCookies");
    if (!consentimientoGuardado) {
      setMostrarCookies(true);
    }
  }, [loading]);

  return (
    <>
      <div className="transitionComponents">
        <div className={`vistaOverlay ${mostrarContact ? "vistaOculta" : "vistaVisible"}`}>
          <MainCardNew dataCocteles={data} />
        </div>
        <div className={`vistaOverlay ${mostrarContact ? "vistaVisible" : "vistaOculta"}`}>
          <Contact />
        </div>
      </div>
      {mostrarCookies && (
        <PopUpCookies onGuardar={() => setMostrarCookies(false)} />
      )}
    </>
  );
}

export function Head() {
  return <title>LONDON LOUNGE BAR</title>;
}
