import React, { useMemo } from 'react';
import "./NavBarStyles.css";
import { motion, AnimatePresence } from "framer-motion";

function elegirGlifosRandom(cantidad) {
  const glifosDisponibles = "abcdeghjklmnopqrstuvwxyz".split("");
  const glifoElegido = [];
  for (let i = 0; i < cantidad; i++) {
    glifoElegido.push(glifosDisponibles[Math.floor(Math.random() * glifosDisponibles.length)]);
  }
  return glifoElegido;
}

const REPETICIONES = 8;

export default function NavBar({setMostrarContact, mostrarContact, loading}) {
  const mostrarGradienteMini = loading || mostrarContact;
  const glifoRandom = useMemo(() => elegirGlifosRandom(REPETICIONES), []);

  const grupo = (sufijo, oculto) => (
    <div className="grupoMarquesina" aria-hidden={oculto ? "true" : undefined}>
      {glifoRandom.map((glifo, i) => (
        <span key={`${sufijo}${i}`}>LONDON LOUNGE BAR <span className='munequito'>{glifo}</span></span>
      ))}
    </div>
  );

  return (
    <>
    <section className="navBar" style={{ width: loading ? "calc(100% + 77.5px)" : null }}>

      <div className="logoLondon">
        <div className={`logoLondonFondo ${mostrarGradienteMini ? "logoLondonTransparente" : "logoLondonFluido"}`} />
        <div className="marquesina">
          {grupo("a", false)}
          {grupo("b", true)}
          {grupo("c", true)}
          {grupo("d", true)}
        </div>
      </div>
      <AnimatePresence>
       {!loading ? (
        <motion.button className="menuIcon" initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1, transition: { delay: 0.5 } }}
        exit={{ opacity: 0, scale: 0 }} 
        onClick={() => setMostrarContact(prev => !prev)}>
        <div className={`logoLondonFondo ${mostrarGradienteMini ? "logoLondonTransparente" : "logoLondonFluido"}`} />
        <motion.span className="menuIconTexto"
        animate={{ rotate: mostrarContact ? 135 : 0 }}
        transition={{ duration: 0.6 }}>+</motion.span>
      </motion.button>) : null}
      </AnimatePresence>
        </section>
    </>
  );
}
