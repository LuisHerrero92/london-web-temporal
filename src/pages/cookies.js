import React from 'react';
import { navigate } from 'gatsby';
import Cookies from '../components/Legal/Cookies';
import { useSite } from '../context/SiteContext';

export default function CookiesPage() {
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
          <Cookies />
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
  return <title>Política de Cookies | London Lounge Bar</title>;
}
