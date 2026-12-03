import React, { useState } from "react"
import "./FilterStyles.css"
import { motion, AnimatePresence } from "framer-motion"
import PopupOrden from "./PopUpOrden"
import PopupFiltrar from "./PopUpFiltrar"
import SvgOrden from "../svgButtons/SvgOrden"
import SvgNombre from "../svgButtons/SvgNombre"
import SvgPrecio from "../svgButtons/SvgPrecio"
import SvgRegion from "../svgButtons/SvgRegion"
import SvgEstrellaMainFilter from "../svgButtons/SvgEstrellaMainFilter"
import SvgFiltrar from "../svgButtons/SvgFiltrar"

export default function MainFilterCoctail({
  categoria,
  bebidas,
  mostrarNombre,
  mostrarPrecio,
  mostrarInfo,
  mostrarGradiente,
  mostrarImagen,
  mostrarRegion,
  mostrarGrafica,
  mostrarFavoritos,
  hayFavoritos,
  mostrarFiltros,
  ordenPor,
  filtrarPor,
  setFiltrarPor,
  setMostrarNombre,
  setMostrarPrecio,
  setMostrarInfo,
  setMostrarGradiente,
  setMostrarImagen,
  setMostrarFiltros,
  setMostrarRegion,
  setMostrarGrafica,
  setMostrarFavoritos,
  setOrdenPor,
}) {
  const categoriaLower = categoria?.toLowerCase()
  const esCoctail = categoriaLower === "cocktails"
  const esCerveza = categoriaLower === "cerveza"
  const imagenGradienteOn = esCoctail
    ? mostrarImagen || mostrarGradiente
    : mostrarImagen
  const [mostrarPopupOrden, setMostrarPopupOrden] = useState(false)
  const [mostrarPopupFiltrar, setMostrarPopupFiltrar] = useState(false)

  const abrirFiltrar = () => {
    setMostrarPopupFiltrar(true)
  }

  const toggleImagenGradiente = () => {
    const nuevoValor = !imagenGradienteOn
    setMostrarImagen(nuevoValor)
    if (esCoctail) setMostrarGradiente(nuevoValor)
  }

  const filtrosAleatorios = () => {
    const nombre = Math.random() < 0.5
    const info = Math.random() < 0.5
    const precio = Math.random() < 0.5
    const imagen = esCoctail && Math.random() < 0.5
    const gradiente = esCoctail && Math.random() < 0.5
    const region = !esCoctail && !esCerveza && Math.random() < 0.5
    const grafica = !esCerveza && Math.random() < 0.5

    setMostrarNombre(nombre)
    setMostrarInfo(info)
    setMostrarPrecio(precio)
    if (esCoctail) setMostrarImagen(imagen)
    if (esCoctail) setMostrarGradiente(gradiente)
    if (!esCoctail && !esCerveza) setMostrarRegion(region)
    if (!esCerveza) setMostrarGrafica(grafica)
    if (hayFavoritos) setMostrarFavoritos(Math.random() < 0.5)

    if (!nombre && !info && !precio && !imagen && !gradiente && !region && !grafica) {
      setMostrarNombre(true)
    }
  }

  return (
    <>
      <section
        className="mainFilter"
        style={{
          background: "#1a1a1a",
          transitionDelay: mostrarFiltros ? "0s" : "0.4s",
        }}
      >
        <motion.div
          className="filterTopButton"
          style={{ overflow: "hidden", alignSelf: "center" }}
          animate={{ width: mostrarFiltros ? "100%" : "auto" }}
          transition={{
            duration: 0.4,
            ease: "easeInOut",
            delay: mostrarFiltros ? 0 : 0.4,
          }}
        >
          <button
            className={!mostrarFiltros ? "btnMostrarFiltros" : ""}
            style={{
              color: mostrarFiltros ? "var(--blancoCrudo)" : undefined,
              transitionDelay: mostrarFiltros ? "0s" : "0.4s",
            }}
            onClick={() => setMostrarFiltros(prev => !prev)}
          >
            {mostrarFiltros ? "OCULTAR FILTROS" : "MOSTRAR FILTROS"}
            {mostrarFiltros && <span className="menosFiltros">-</span>}
          </button>
        </motion.div>

        <AnimatePresence initial={false}>
          {mostrarFiltros && (
            <motion.div
              key="bottom-row"
              style={{ overflow: "hidden" }}
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: "auto",
                opacity: 1,
                transition: { delay: 0.4, duration: 0.4, ease: "easeInOut" },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: { delay: 0, duration: 0.4, ease: "easeInOut" },
              }}
            >
            <div className={`mainFilterBottomRow ${esCerveza ? "bottomRowCerveza" : ""}`}>
              {!esCerveza && (
                <div className="mainFilterFirstColumn">
                  <button
                    aria-label="Ordenar por"
                    className={`botonSvgFondo filterOrder ${
                      !ordenPor ? "btn-inactivo" : ""
                    }`}
                    onClick={() => setMostrarPopupOrden(true)}
                  >
                    <SvgOrden />
                  </button>
                </div>
              )}
              <div className={`mainFilterSecondColumn ${esCerveza ? "filaUnica" : ""}`}>
                {esCerveza ? (
                  <>
                    <button
                      className={`botonSvgFondo filterNombre ${
                        !mostrarNombre ? "btn-inactivo" : ""
                      }`}
                      onClick={() => setMostrarNombre(prev => !prev)}
                    >
                      <SvgNombre />
                      <span>NOMBRE</span>
                    </button>

                    {hayFavoritos && (
                      <button
                        className={`botonSvgFondo filterFavoritos ${
                          !mostrarFavoritos ? "btn-inactivo" : ""
                        }`}
                        aria-label="Mostrar favoritos"
                        onClick={() => setMostrarFavoritos(prev => !prev)}
                      >
                        <SvgEstrellaMainFilter />
                      </button>
                    )}

                    <div className="mainInfoPrecio">
                      <button
                        className={`filterInfo ${
                          !mostrarInfo ? "btn-inactivo" : ""
                        }`}
                        onClick={() => setMostrarInfo(prev => !prev)}
                      >
                        i
                      </button>
                      <button
                        className={`botonSvgFondo filterPrecio ${
                          !mostrarPrecio ? "btn-inactivo" : ""
                        }`}
                        onClick={() => setMostrarPrecio(prev => !prev)}
                      >
                        <SvgPrecio />
                        <span className="ajusteMovil">€</span>
                      </button>
                    </div>

                    <button className="filterRandom" onClick={filtrosAleatorios}>
                      RANDOM
                    </button>
                  </>
                ) : (
                  <>
                    <div className="topRow">
                      <button
                        className={`botonSvgFondo filterNombre ${
                          !mostrarNombre ? "btn-inactivo" : ""
                        }`}
                        onClick={() => setMostrarNombre(prev => !prev)}
                      >
                        <SvgNombre />
                        <span>NOMBRE</span>
                      </button>

                      {hayFavoritos && (
                        <button
                          className={`botonSvgFondo filterFavoritos ${
                            !mostrarFavoritos ? "btn-inactivo" : ""
                          }`}
                          aria-label="Mostrar favoritos"
                          onClick={() => setMostrarFavoritos(prev => !prev)}
                        >
                          <SvgEstrellaMainFilter />
                        </button>
                      )}

                      <div className="mainInfoPrecio">
                        <button
                          className={`filterInfo ${
                            !mostrarInfo ? "btn-inactivo" : ""
                          }`}
                          onClick={() => setMostrarInfo(prev => !prev)}
                        >
                          i
                        </button>
                        <button
                          className={`botonSvgFondo filterPrecio ${
                            !mostrarPrecio ? "btn-inactivo" : ""
                          }`}
                          onClick={() => setMostrarPrecio(prev => !prev)}
                        >
                          <SvgPrecio />
                          <span className="ajusteMovil">€</span>
                        </button>
                      </div>
                      <button className="filterPopUp" onClick={abrirFiltrar}>
                        <SvgFiltrar />
                        <span>FILTRAR</span>
                      </button>
                    </div>
                    <div className="bottomRow">
                      <div className="filterList">
                        {(esCoctail || esCerveza) && (
                          <button
                            className={`filterOn ${
                              !imagenGradienteOn ? "btn-inactivo" : ""
                            }`}
                            onClick={toggleImagenGradiente}
                          >
                            {imagenGradienteOn ? "OFF" : "ON"}
                          </button>
                        )}

                        {(esCoctail || esCerveza) && (
                          <button
                            className={`filterImg ${
                              !mostrarImagen ? "btn-inactivo" : ""
                            }`}
                            onClick={() => setMostrarImagen(prev => !prev)}
                          >
                            IMG
                          </button>
                        )}

                        {esCoctail && (
                          <button
                            className={`filterDeg ${
                              !mostrarGradiente ? "btn-inactivo" : ""
                            }`}
                            onClick={() => setMostrarGradiente(prev => !prev)}
                          >
                            DEG
                          </button>
                        )}
                      </div>
                      {!esCoctail && !esCerveza && (
                        <button
                          className={`filterRegion ${
                            !mostrarRegion ? "btn-inactivo" : ""
                          }`}
                          aria-label="Mostrar región de origen"
                          onClick={() => setMostrarRegion(prev => !prev)}
                        >
                          <SvgRegion />
                        </button>
                      )}
                      {!esCerveza && (
                        <button
                          className={`filterGrafica ${!mostrarGrafica ? "btn-inactivo" : ""}`}
                          aria-label="Mostrar gráfica de sabores"
                          onClick={() => setMostrarGrafica(prev => !prev)}
                        >
                          <svg
                            width="72"
                            height="26"
                            id="Capa_2"
                            data-name="Capa 2"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="-1 -1 98 35"
                          >
                            <g id="Capa_1-2" data-name="Capa 1">
                              <path
                                className="btnGrafica"
                                d="M0,16.5c0-1.46,1.19-2.65,2.65-2.65h7.02c3.66,0,6.94-2.27,8.23-5.7,1.29-3.43,4.57-5.7,8.23-5.7h7.35c1.58,0,3.14-.42,4.51-1.22C39.35.42,40.9,0,42.49,0h7.62c3.5,0,6.65,2.16,7.9,5.43,1.26,3.28,4.41,5.44,7.91,5.43h5.8c2.62,0,5.04-1.42,6.33-3.7,1.29-2.28,3.71-3.7,6.33-3.7h1.6c5.53,0,10.02,4.48,10.02,10.02v6.03c0,5.54-4.49,10.02-10.02,10.02h-1.61c-2.61,0-5.02-1.4-6.31-3.67-1.29-2.27-3.7-3.68-6.32-3.67h-5.85c-3.49.01-6.61,2.16-7.87,5.41-1.26,3.26-4.39,5.4-7.88,5.4h-7.65c-1.58,0-3.14-.42-4.51-1.22-1.37-.8-2.92-1.22-4.51-1.22h-7.35c-3.66,0-6.94-2.27-8.23-5.7-1.29-3.43-4.57-5.7-8.23-5.7H2.65c-1.46,0-2.65-1.19-2.65-2.65Z"
                              />
                            </g>
                          </svg>
                        </button>
                      )}
                      <button className="filterRandom" onClick={filtrosAleatorios}>
                        RANDOM
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
      <AnimatePresence>
        {mostrarPopupOrden && (
          <PopupOrden
            key="orden"
            onCerrar={() => setMostrarPopupOrden(false)}
            ordenPor={ordenPor}
            setOrdenPor={setOrdenPor}
            bebidas={bebidas}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {mostrarPopupFiltrar && (
          <PopupFiltrar
            key="filtrar"
            onCerrar={() => setMostrarPopupFiltrar(false)}
            esCoctail={esCoctail}
            filtrarPor={filtrarPor}
            setFiltrarPor={setFiltrarPor}
            bebidas={bebidas}
          />
        )}
      </AnimatePresence>

    </>
  )
}
