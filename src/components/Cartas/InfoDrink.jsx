import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { GatsbyImage } from "gatsby-plugin-image";
import { useImagenesCocktails } from '../../hooks/useImagenesCocktails';
import GraficoSabores from '../CoctailCard/GraficoSabores';
import SvgEstrella from '../svgButtons/SvgEstrella';
import SvgSinExistencias from '../svgButtons/SvgSinExistencias';

function valorSabor(crudo) {
  if (crudo === undefined || crudo === null || crudo === "") return 0;
  const numero = parseFloat(String(crudo).replace(",", "."));
  return Number.isNaN(numero) ? 0 : Math.round(numero * 100);
}

function usePrevio(valor) {
  const ref = useRef(valor);
  useEffect(() => {
    ref.current = valor;
  });
  return ref.current;
}

function useConRetrasoAlActivar(valor, retrasoMs) {
  const [aplicado, setAplicado] = useState(valor);
  useEffect(() => {
    if (valor) {
      const id = setTimeout(() => setAplicado(true), retrasoMs);
      return () => clearTimeout(id);
    }
    setAplicado(false);
  }, [valor, retrasoMs]);
  return aplicado;
}

function useAlturaCompartidaNombrePrecio(mostrarNombre, activa) {
  const nombreRef = useRef(null);
  const [alto, setAlto] = useState(null);

  useEffect(() => {
    if (!mostrarNombre) {
      setAlto(null);
      return;
    }
    const medir = () => {
      const h = nombreRef.current?.getBoundingClientRect().height || 0;
      if (h) setAlto(h);
    };

    let frame;
    const inicio = performance.now();
    const seguir = () => {
      medir();
      if (performance.now() - inicio < 600) {
        frame = requestAnimationFrame(seguir);
      }
    };
    frame = requestAnimationFrame(seguir);

    let timer = null;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(medir, 50);
    });
    if (nombreRef.current) ro.observe(nombreRef.current);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      clearTimeout(timer);
    };
  }, [mostrarNombre, activa]);

  return { nombreRef, alto };
}

function useAlturaReal(activo) {
  const ref = useRef(null);
  const [alto, setAlto] = useState(null);
  const ultimoRef = useRef(null);

  useEffect(() => {
    if (!activo) {
      setAlto(null);
      ultimoRef.current = null;
      return;
    }
    const medir = () => {
      const h = ref.current?.getBoundingClientRect().height || 0;
      if (h && (ultimoRef.current == null || Math.abs(h - ultimoRef.current) > 1)) {
        ultimoRef.current = h;
        setAlto(h);
      }
    };

    let frame;
    const inicio = performance.now();
    const seguir = () => {
      medir();
      if (performance.now() - inicio < 600) {
        frame = requestAnimationFrame(seguir);
      }
    };
    frame = requestAnimationFrame(seguir);

    let timer = null;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(medir, 50);
    });
    if (ref.current) ro.observe(ref.current);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      clearTimeout(timer);
    };
  }, [activo]);

  return { ref, alto };
}

function useValorConMinimo(valor, duracionMs) {
  const [forzado, setForzado] = useState(false);
  const timerRef = useRef(null);
  useEffect(() => {
    if (valor) {
      setForzado(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setForzado(false), duracionMs);
    }
  }, [valor, duracionMs]);
  useEffect(() => () => clearTimeout(timerRef.current), []);
  return valor || forzado;
}

export default function InfoDrink({
  bebida,
  categoria,
  mostrarNombre,
  mostrarPrecio,
  mostrarInfo,
  mostrarGradiente,
  mostrarRegion,
  mostrarImagen,
  mostrarGrafica,
  mostrarFavoritos,
}) {
  const categoriaLower = categoria?.toLowerCase();
  const esCoctail = categoriaLower === "cocktails";
  const esCerveza = categoriaLower === "cerveza";
  const puedeMostrarRegion = !esCoctail && !esCerveza;

  const precioLlenaFilaArriba = mostrarPrecio && !mostrarNombre;
  const soloGradiente =
    mostrarGradiente &&
    !mostrarNombre &&
    !mostrarInfo &&
    !mostrarPrecio &&
    !mostrarImagen &&
    !mostrarGrafica &&
    !(puedeMostrarRegion && mostrarRegion);

  const hayFilaPropiaDebajo = mostrarInfo || (puedeMostrarRegion && mostrarRegion);
  const igualarAltura = useConRetrasoAlActivar(!hayFilaPropiaDebajo, 450);

  const nombrePrecioCompartido = mostrarNombre && mostrarPrecio && hayFilaPropiaDebajo;
  const { nombreRef, alto: altoNombrePrecio } = useAlturaCompartidaNombrePrecio(
    mostrarNombre,
    nombrePrecioCompartido
  );
  const estiloAltoNombrePrecio = altoNombrePrecio != null ? { height: altoNombrePrecio } : undefined;

  const mostrarPrecioPrevio = usePrevio(mostrarPrecio);
  const mostrarNombrePrevio = usePrevio(mostrarNombre);
  const precioCambiaConNombreApagado =
    !mostrarNombre && !mostrarNombrePrevio && mostrarPrecio !== mostrarPrecioPrevio;
  const precioPersiana = useValorConMinimo(precioCambiaConNombreApagado, 450);

  const filaArribaOcupada = mostrarNombre || mostrarPrecio;

  const topInfoClase = `${mostrarPrecio ? (precioLlenaFilaArriba ? "precioSolo" : "conPrecio") : ""}${igualarAltura ? " igualarAltura" : ""}${precioPersiana ? " precioPersiana" : ""}${filaArribaOcupada ? " filaArribaOcupada" : ""}`.trim();

  const nombreCambiaConPrecioApagado =
    !mostrarPrecio && !mostrarPrecioPrevio && mostrarNombre !== mostrarNombrePrevio;
  const nombrePersiana = useValorConMinimo(nombreCambiaConPrecioApagado, 450);

  const imagenesCocktails = useImagenesCocktails();
  const imagen = imagenesCocktails[bebida.imagen?.trim()];
  const tieneImagen = Boolean(imagen);
  const tieneGradiente = Boolean(bebida.gradiente?.trim());

  const esWhiskey = categoriaLower === "whiskey";

  const sabores = esWhiskey
    ? [
        { label: "Dulce", value: valorSabor(bebida.dulce) },
        { label: "Ahumado", value: valorSabor(bebida.ahumado) },
        { label: "Seco", value: valorSabor(bebida.seco) },
      ]
    : [
        { label: "Alcohol", value: valorSabor(bebida.alcohol) },
        { label: "Dulce", value: valorSabor(bebida.dulce) },
        { label: "Ácido", value: valorSabor(bebida.acido) },
        { label: "Salado", value: valorSabor(bebida.salado) },
        { label: "Picante", value: valorSabor(bebida.picante) },
        { label: "Ahumado", value: valorSabor(bebida.ahumado) },
        { label: "Amargo", value: valorSabor(bebida.amargo) },
        { label: "Seco", value: valorSabor(bebida.seco) },
      ];

  const { ref: ingredientesRef, alto: altoIngredientes } = useAlturaReal(mostrarInfo);
  const { ref: paisRef, alto: altoPais } = useAlturaReal(puedeMostrarRegion && mostrarRegion);
  const { ref: imagenRef, alto: altoImagen } = useAlturaReal(mostrarImagen && tieneImagen);
  const { ref: graficaRef, alto: altoGrafica } = useAlturaReal(!esCerveza && mostrarGrafica);

  const nombreVisibleClase = mostrarNombre || mostrarPrecio;
  const nombreAnchoObjetivo = mostrarNombre
    ? (mostrarPrecio ? "calc(100% - 70px)" : "100%")
    : (nombrePersiana ? "100%" : "calc(100% - 70px)");
  const ocultoLateral = !mostrarNombre && !nombrePersiana;

  const sinStock = bebida.stock?.trim().toLowerCase() === "no";

  const esFavorito = mostrarFavoritos && (bebida.favorito === true || bebida.favorito === "true");
  const estrellaEnNombre = esFavorito && mostrarNombre;
  const estrellaEnPrecio = esFavorito && !mostrarNombre && mostrarPrecio;
  const estrellaEnIngredientes = esFavorito && !mostrarNombre && !mostrarPrecio && mostrarInfo;

  const tieneAlgoVisible =
    mostrarNombre || mostrarPrecio || mostrarInfo ||
    (puedeMostrarRegion && mostrarRegion) ||
    (!esCerveza && mostrarGrafica) ||
    (mostrarImagen && tieneImagen) ||
    (esCoctail && mostrarGradiente && tieneGradiente);

  return (
    <div className={`tarjetaBebidaWrap${tieneAlgoVisible ? "" : " vacia"}`}>
    <section
      className={`infoCoctailContainer2${sinStock ? " sinStock" : ""}`}
      data-bebida-id={bebida.id}
    >
      {esCoctail && tieneGradiente && (
        <div
          className="gradientBoxWrap"
          style={{
            width: mostrarGradiente ? (soloGradiente ? "100%" : "9%") : "0%",
            flexShrink: 0,
            alignSelf: "stretch",
          }}
        >
          <div className="gradientBox2" style={{ background: bebida.gradiente }} />
        </div>
      )}

      <div className="infoBox2">
        <div className={`topInfo2 ${topInfoClase}`.trim()}>
          <div className="col1Stack">
            <div
              className={`encogeV nombre${nombreVisibleClase ? " visible" : ""}${
                ocultoLateral ? " oculto-lateral" : ""
              }${nombrePersiana ? " persiana-vertical" : ""}`}
              style={{
                width: nombreAnchoObjetivo,
                minWidth: 0,
                ...(altoNombrePrecio != null && !nombrePrecioCompartido ? { maxHeight: altoNombrePrecio } : null),
              }}
            >
              <div className="nombreCoctail2" ref={nombreRef}>
                {bebida.nombre.toUpperCase()}
                <AnimatePresence>
                  {estrellaEnNombre && (
                    <motion.span
                      className="estrellaFavoritoWrap"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <SvgEstrella />
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div
              className={`encogeV ingredientes${mostrarInfo ? " visible" : ""}`}
              style={{
                width: "100%",
                minWidth: 0,
                ...(altoIngredientes != null ? { maxHeight: altoIngredientes } : null),
              }}
            >
              <div className="ingredientesCoctail2" style={{ minHeight: 37.5 }} ref={ingredientesRef}>
                {bebida.ingredientes}
                <AnimatePresence>
                  {estrellaEnIngredientes && (
                    <motion.span
                      className="estrellaFavoritoWrap"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <SvgEstrella />
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {puedeMostrarRegion && (
              <div
                className={`encogeV${mostrarRegion ? " visible" : ""}`}
                style={{
                  width: "100%",
                  minWidth: 0,
                  ...(altoPais != null ? { maxHeight: altoPais } : null),
                }}
              >
                <div className="paisBox2" style={{ minHeight: 37.5 }} ref={paisRef}>
                  <span className="paisTexto">{bebida.pais}</span>
                </div>
              </div>
            )}
          </div>

          <div className="precioColWrap">
            <div className="precioCoctail2" style={estiloAltoNombrePrecio}>
              <AnimatePresence>
                {estrellaEnPrecio && (
                  <motion.span
                    className="estrellaFavoritoWrap"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <SvgEstrella />
                  </motion.span>
                )}
              </AnimatePresence>
              {bebida.precio.replace(",", ".")}
            </div>
          </div>
        </div>

        <div
          className={`encogeV imagen${mostrarImagen && tieneImagen ? " visible" : ""}`}
          style={{
            width: "100%",
            ...(altoImagen != null ? { maxHeight: altoImagen } : null),
          }}
        >
          <div className="imgContainer2" ref={imagenRef}>
            {tieneImagen && (
              <GatsbyImage image={imagen} alt={bebida.nombre} loading="eager" className="fotoCocktail" />
            )}
          </div>
        </div>

        {!esCerveza && (
          <div
            className={`encogeV grafica${mostrarGrafica ? " visible" : ""}`}
            style={{
              width: "100%",
              ...(altoGrafica != null ? { maxHeight: altoGrafica } : null),
            }}
          >
            <div className="graficaSaboresBox" ref={graficaRef}>
              <GraficoSabores sabores={sabores} />
            </div>
          </div>
        )}
      </div>

      {sinStock && (
        <div className="sinStockOverlay">
          <SvgSinExistencias />
        </div>
      )}
    </section>
    </div>
  );
}
