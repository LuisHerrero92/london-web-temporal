import React from 'react';
import { navigate } from 'gatsby';
import AvisoLegal from '../components/Legal/AvisoLegal';
import { useSite } from '../context/SiteContext';

export default function AvisoLegalPage() {
  const { setMostrarContact } = useSite();

  return (
    <>
      <div
        className="legalScroll"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          padding: "40px 20px",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <AvisoLegal />
        </div>
      </div>
      <button
        className="volverCartaBoton"
        onClick={() => {
          setMostrarContact(false);
          navigate('/');
        }}
      >
        VOLVER A LA CARTA
      </button>
    </>
  );
}

export function Head() {
  return <title>Aviso Legal | London Lounge Bar</title>;
}
