import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from "framer-motion";
import "./PopUpStyles.css";
import { extraerPais } from "../../utils/extraerPais";

export default function PopupFiltrar({ onCerrar, esCoctail, filtrarPor, setFiltrarPor, bebidas }) {
  const [montado, setMontado] = useState(false);
  useEffect(() => {
    setMontado(true);
  }, []);

  if (!montado) return null;

  const paises = [...new Set(
    (bebidas || [])
      .map((bebida) => esCoctail ? bebida["ingrediente clave"]?.trim() : extraerPais(bebida.pais))
      .filter(Boolean)
  )].sort((a, b) => a.localeCompare(b));

  const elegirPais = (pais) => {
    setFiltrarPor(filtrarPor === pais ? null : pais);
  };

  return createPortal(
    <motion.div
      className="popupOverlay"
      onClick={onCerrar}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="popupOrdenar" role="presentation" onClick={(e) => e.stopPropagation()}>
        <div className="popupOrdenarHeader">
          <span>FILTRAR</span>
          <button className="popupCerrar" onClick={onCerrar} aria-label="Cerrar">✕</button>
        </div>
        <div className="popupOrdenarBody">
          {paises.length === 0 ? (
            <p>Esta categoría no tiene datos para filtrar.</p>
          ) : (
            paises.map((pais, i) => (
              <div className="popupOrdenarFila" key={pais}>
                <span className="popupOrdenarNumero">[{String(i + 1).padStart(2, "0")}]</span>
                <span className="popupOrdenarNombre">{pais.toUpperCase()}</span>
                <span className="popupOrdenarOpciones">
                  <button
                    className={`opcionOrden ${filtrarPor === pais ? "opcionOrdenActiva" : ""}`}
                    onClick={() => elegirPais(pais)}
                  >
                    SELECCIONAR
                  </button>
                </span>
              </div>
            ))
          )}
          <button
            className="popupLimpiarFiltro"
            onClick={() => setFiltrarPor(null)}
          >
            LIMPIAR FILTRO
          </button>
        </div>
      </div>
    </motion.div>,
    document.body
  );
}
