import React from 'react';
import { motion } from "framer-motion";
import LogoCargaGiratorio from './LogoCargaGiratorio';
import Tachado from '../../images/Tachado.svg';
import "./LandingStyles.css";

export default function Landing() {

  return (
    <>
    <motion.section className='landingPage' exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}>
      <div className="textLanding">
        <div className="landingSpacerTop" aria-hidden="true" />
        <div className="landingTextBlock">
          <h1>LA CULTURA DEL <br /> BUEN BEBER.</h1>
          <h2>
            EL <span className="circleWord">BUEN</span> PRODUCTO
            <br />
            AL ALCANCE DE{" "}
            <span className="palabraTachada">
              TODOS
              <img src={Tachado} className="tachado" alt="" />
            </span>
            <br />
            <span className="genteStyle">NUESTRA GENTE.</span>
          </h2>
        </div>
        <div className="landingSpacerBottom" aria-hidden="true" />
        <div className="logoLanding" role="img" aria-label="Cargando">
          <LogoCargaGiratorio width={83} height={83} />
        </div>
      </div>
      </motion.section>
    </>
  );
}
