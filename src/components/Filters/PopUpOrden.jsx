import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from "framer-motion";
import "./PopUpStyles.css";
import { CRITERIOS_ORDEN, tieneValorValido } from "../../utils/criteriosOrden";

export default function PopupOrden({ onCerrar, ordenPor, setOrdenPor, bebidas }) {
  const [montado, setMontado] = useState(false);
  useEffect(() => {
    setMontado(true);
  }, []);

  if (!montado) return null;

  const CRITERIOS = CRITERIOS_ORDEN
    .filter((criterio) => (bebidas || []).some((bebida) => tieneValorValido(bebida, criterio.campo)))
    .map((criterio, i) => ({ ...criterio, numero: String(i + 1).padStart(2, "0") }));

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
          <span>ORDENAR POR</span>
          <button className="popupCerrar" onClick={onCerrar} aria-label="Cerrar">✕</button>
        </div>
        <div className="popupOrdenarBody">
          {CRITERIOS.map((criterio) => (
            <div className="popupOrdenarFila" key={criterio.numero}>
              <span className="popupOrdenarNumero">[{criterio.numero}]</span>
              <span className="popupOrdenarNombre">{criterio.nombre}</span>
              <span className="popupOrdenarOpciones">
                <button
                  className={`opcionOrden ${
                    ordenPor?.criterio === criterio.nombre && ordenPor?.direccion === "asc"
                      ? "opcionOrdenActiva"
                      : ""
                  }`}
                  onClick={() => setOrdenPor({ criterio: criterio.nombre, direccion: "asc" })}
                >
                  ASCENDENTE
                </button>
                <span> / </span>
                <button
                  className={`opcionOrden ${
                    ordenPor?.criterio === criterio.nombre && ordenPor?.direccion === "desc"
                      ? "opcionOrdenActiva"
                      : ""
                  }`}
                  onClick={() => setOrdenPor({ criterio: criterio.nombre, direccion: "desc" })}
                >
                  DESCENDENTE
                </button>
              </span>
            </div>
          ))}
          <button
            className="popupLimpiarFiltro"
            onClick={() => setOrdenPor(null)}
          >
            LIMPIAR FILTRO
          </button>
        </div>
      </div>
    </motion.div>,
    document.body
  );
}
