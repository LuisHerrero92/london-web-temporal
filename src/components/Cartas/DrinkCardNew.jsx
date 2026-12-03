import React, { useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import InfoDrink from "./InfoDrink";
import DisabledFilters from "../Filters/DisabledFilters";
import MainFilterCoctail from "../Filters/MainFilterCoctail.jsx";
import { obtenerEspacioSuperior } from "../../utils/espacioCarta";
import { CRITERIOS_ORDEN } from "../../utils/criteriosOrden";
import { extraerPais } from "../../utils/extraerPais";

const valorParaOrdenar = (bebida, campo) => {
  const crudo = bebida[campo];
  if (crudo === undefined || crudo === null || crudo === "") return null;
  const numero = parseFloat(String(crudo).replace(",", ".").replace(/[^\d.-]/g, ""));
  return Number.isNaN(numero) ? null : numero;
};

const ordenarBebidas = (lista, ordenPor) => {
  if (!ordenPor) return lista;
  const campo = CRITERIOS_ORDEN.find(c => c.nombre === ordenPor.criterio)?.campo;
  if (!campo) return lista;
  const signo = ordenPor.direccion === "desc" ? -1 : 1;
  return [...lista].sort((a, b) => {
    const valorA = valorParaOrdenar(a, campo);
    const valorB = valorParaOrdenar(b, campo);
    if (valorA === null && valorB === null) return 0;
    if (valorA === null) return 1;
    if (valorB === null) return -1;
    return (valorA - valorB) * signo;
  });
};

const filtrarArriba = (lista, filtrarPor, esCoctail) => {
  if (!filtrarPor) return lista;
  const criterioDe = (bebida) => esCoctail ? bebida["ingrediente clave"]?.trim() : extraerPais(bebida.pais);
  return [...lista].sort((a, b) => {
    const aCoincide = criterioDe(a) === filtrarPor ? 0 : 1;
    const bCoincide = criterioDe(b) === filtrarPor ? 0 : 1;
    return aCoincide - bCoincide;
  });
};

export default function DrinkCardNew({ categoria, bebidas, filtros, setCampo, desactivarFilter }) {
    const {
    mostrarNombre,
    mostrarPrecio,
    mostrarInfo,
    mostrarImagen,
    mostrarGradiente,
    mostrarRegion,
    mostrarGrafica,
    mostrarFavoritos,
    mostrarFiltros,
    ordenPor,
    filtrarPor,
  } = filtros;

  const esCoctail = categoria?.toLowerCase() === "cocktails";
  const esCerveza = categoria?.toLowerCase() === "cerveza";

  const hayFavoritos = bebidas.some(
    bebida => bebida.favorito === true || bebida.favorito === "true"
  );

  const todosDesactivados =
    !mostrarNombre && !mostrarInfo && !mostrarPrecio &&
    !(esCoctail && mostrarImagen) &&
    !(esCoctail && mostrarGradiente) &&
    !(!esCoctail && !esCerveza && mostrarRegion) &&
    !(!esCerveza && mostrarGrafica);

 useEffect(() => {
  if (todosDesactivados) {
    const target = document.getElementById(categoria.toLowerCase());
    if (target) {
      const espacioSuperior = obtenerEspacioSuperior();
      target.style.minHeight = `${window.innerHeight - espacioSuperior}px`;
    }
    return () => {
      setTimeout(() => { if (target) target.style.minHeight = ""; }, 1000);
    };
  }
}, [todosDesactivados, categoria]);

  const bebidasOrdenadas = filtrarArriba(ordenarBebidas(bebidas, ordenPor), filtrarPor, esCoctail);

  return (
    <section className="coctailSection" id={categoria.toLowerCase()}>
      <h3 className="coctailListTitle">{categoria.toUpperCase()}</h3>

      <MainFilterCoctail
        categoria={categoria}
        bebidas={bebidas}
        mostrarNombre={mostrarNombre}
        setMostrarNombre={setCampo("mostrarNombre")}
        mostrarPrecio={mostrarPrecio}
        setMostrarPrecio={setCampo("mostrarPrecio")}
        mostrarInfo={mostrarInfo}
        setMostrarInfo={setCampo("mostrarInfo")}
        mostrarImagen={mostrarImagen}
        setMostrarImagen={setCampo("mostrarImagen")}
        mostrarGradiente={mostrarGradiente}
        setMostrarGradiente={setCampo("mostrarGradiente")}
        mostrarRegion={mostrarRegion}
        setMostrarRegion={setCampo("mostrarRegion")}
        mostrarGrafica={mostrarGrafica}
        setMostrarGrafica={setCampo("mostrarGrafica")}
        mostrarFavoritos={mostrarFavoritos}
        setMostrarFavoritos={setCampo("mostrarFavoritos")}
        hayFavoritos={hayFavoritos}
        mostrarFiltros={mostrarFiltros}
        setMostrarFiltros={setCampo("mostrarFiltros")}
        ordenPor={ordenPor}
        setOrdenPor={setCampo("ordenPor")}
        filtrarPor={filtrarPor}
        setFiltrarPor={setCampo("filtrarPor")}
      />

      <AnimatePresence mode="wait">
        {!todosDesactivados ? (
          <motion.div
            className="coctailListContainer2"
            key="filtros-on"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
            transition={{ layout: { duration: 0.4, ease: "easeInOut" } }}
          >
            {bebidasOrdenadas.map((bebida) => (
              <InfoDrink
                key={bebida.id}
                bebida={bebida}
                categoria={categoria}
                mostrarNombre={mostrarNombre}
                mostrarPrecio={mostrarPrecio}
                mostrarInfo={mostrarInfo}
                mostrarImagen={mostrarImagen}
                mostrarGradiente={mostrarGradiente}
                mostrarRegion={mostrarRegion}
                mostrarGrafica={mostrarGrafica}
                mostrarFavoritos={mostrarFavoritos}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="disabledFilters"
            key="disabled-filters"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <DisabledFilters desactivarFilter={desactivarFilter} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
