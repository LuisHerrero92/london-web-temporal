import React, { useState, useEffect } from 'react';
import { navigate } from 'gatsby';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteProvider, useSite } from '../../context/SiteContext';
import NavBar from '../NavBar/NavBar';
import Landing from '../Landing/Landing';
import MainCardNew from '../Cartas/MainCardNew.jsx';
import Contact from '../Contact/Contact';
import PopUpCookies from '../PopUpCookies/PopUpCookies';

function Shell({ element, location }) {
  const { loading, data, mostrarContact, setMostrarContact } = useSite();
  const enHome = location?.pathname === '/';
  const [mostrarCookies, setMostrarCookies] = useState(false);
  const [origenContacto, setOrigenContacto] = useState(null);

  const handleToggleContact = () => {
    if (!enHome) {
      setOrigenContacto(location.pathname);
      setMostrarContact(true);
      navigate('/');
      return;
    }
    if (mostrarContact) {
      if (origenContacto) {
        const destino = origenContacto;
        setOrigenContacto(null);
        navigate(destino);
        return;
      }
      setMostrarContact(false);
      return;
    }
    setOrigenContacto(null);
    setMostrarContact(true);
  };

  useEffect(() => {
    if (loading) return;
    const consentimientoGuardado = localStorage.getItem("consentimientoCookies");
    if (!consentimientoGuardado) {
      setMostrarCookies(true);
    }
  }, [loading]);

  const fondoOscuro = !loading && !(enHome && mostrarContact);

  return (
    <>
      <div className={`gradienteFondo${fondoOscuro ? " pausado" : ""}`}>
        <div className="mancha mancha1"></div>
        <div className="mancha mancha2"></div>
        <div className="mancha mancha3"></div>
        <div className="mancha mancha4"></div>
        <div className="mancha mancha5"></div>
      </div>
      <motion.section
        className='mainContainer'
        animate={{
          backgroundColor: fondoOscuro ? "#1a1a1a" : null }}
        transition={{
          duration: 0.8,
          ease: [0.25, 0.1, 0.25, 1]
        }}
      >
        <NavBar
          mostrarContact={enHome ? mostrarContact : false}
          setMostrarContact={handleToggleContact}
          loading={loading}
        />

        <div className="contenidoPrincipal">
          <AnimatePresence>
            {loading && <Landing key="landing" />}
          </AnimatePresence>
          {data.length > 0 && (
            <>
            <div className={`transitionComponents cartaPersistente ${enHome && !loading ? "" : "cartaOculta"}`}>
              <div
                className={`vistaOverlay ${mostrarContact ? "vistaOculta" : "vistaVisible"}`}
                style={enHome ? undefined : { transition: "none" }}
              >
                <MainCardNew dataCocteles={data} />
              </div>
              <div
                className={`vistaOverlay ${mostrarContact ? "vistaVisible" : "vistaOculta"}`}
                style={enHome ? undefined : { transition: "none" }}
              >
                <Contact />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!enHome && !loading && (
                <motion.div
                  key={location?.pathname}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                  className="paginaSecundaria"
                >
                  {element}
                </motion.div>
              )}
            </AnimatePresence>
            </>
          )}
        </div>

      </motion.section>
      <AnimatePresence>
        {mostrarCookies && (
          <PopUpCookies key="cookies" onGuardar={() => setMostrarCookies(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

export default function Layout({ element, location }) {
  return (
    <SiteProvider>
      <Shell element={element} location={location} />
    </SiteProvider>
  );
}
