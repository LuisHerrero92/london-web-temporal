import React, {
  useMemo,
  useState,
  useEffect,
  useRef,
  useLayoutEffect,
} from "react"
import "../CoctailCard/coctailsestilos.css"
import "../CoctailCard/DrinkFilterStyles.css"
import DrinkFilter from "../CoctailCard/DrinkFilter"
import DrinkCardNew from "./DrinkCardNew"
import Footer from "../Footer/Footer.jsx"
import { ESPACIO_EXTRA, obtenerEspacioSuperior } from "../../utils/espacioCarta"

const filtrosDefault = {
  mostrarNombre: true,
  mostrarPrecio: true,
  mostrarInfo: true,
  mostrarImagen: true,
  mostrarGradiente: false,
  mostrarRegion: false,
  mostrarGrafica: false,
  mostrarFavoritos: true,
  mostrarFiltros: true,
  ordenPor: null,
  filtrarPor: null,
}

const ordenCategorias = [
  "cocktails",
  "cerveza",
  "gin",
  "ron",
  "vodka",
  "whiskey",
]

export default function MainCardNew({ dataCocteles }) {
  const drinksByCategoria = useMemo(() => {
    const grouped = new Map()
    ;(dataCocteles || []).forEach(bebida => {
      const categoria = bebida.categoria?.trim().toLowerCase()
      if (!categoria) return
      if (!grouped.has(categoria)) grouped.set(categoria, [])
      grouped.get(categoria).push(bebida)
    })
    return grouped
  }, [dataCocteles])

  const categorias = useMemo(
    () => [...drinksByCategoria.keys()],
    [drinksByCategoria]
  )

  const categoriasOrdenadas = useMemo(() => {
    return [...categorias].sort((a, b) => {
      const rankA =
        ordenCategorias.indexOf(a) === -1
          ? ordenCategorias.length
          : ordenCategorias.indexOf(a)
      const rankB =
        ordenCategorias.indexOf(b) === -1
          ? ordenCategorias.length
          : ordenCategorias.indexOf(b)
      return rankA - rankB
    })
  }, [categorias])

  const [categoriaActiva, setCategoriaActiva] = useState(categoriasOrdenadas[0] || "")
  const [filtrosPorCategoria, setFiltrosPorCategoria] = useState({})
  const ordenCambiadoRef = useRef(null)
  const navegandoManualRef = useRef(false)

  const irAlInicioDeCategoria = categoria => {
    const container = document.querySelector(".mainCardContainer")
    const target = document.getElementById(categoria)
    if (!container || !target) return
    const espacioSuperior = obtenerEspacioSuperior()
    const destino =
      target.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop -
      espacioSuperior
    container.scrollTo({ top: destino, behavior: "auto" })
  }

  const setCampo = (categoria, campo) => valorOFn => {
    if (campo === "ordenPor" || campo === "filtrarPor") {
      ordenCambiadoRef.current = categoria
    }
    setFiltrosPorCategoria(prev => {
      const actual = prev[categoria] || filtrosDefault
      const nuevoValor =
        typeof valorOFn === "function" ? valorOFn(actual[campo]) : valorOFn
      return { ...prev, [categoria]: { ...actual, [campo]: nuevoValor } }
    })
  }

  const desactivarFilter = categoria => {
    setFiltrosPorCategoria(prev => ({
      ...prev,
      [categoria]: { ...filtrosDefault },
    }))
  }

   useEffect(() => {
    const container = document.querySelector(".mainCardContainer")
    const filtro = document.querySelector(".drinkFilter")
    if (!container || !filtro) return

    const actualizarEspacioSuperior = () => {
    const altura = filtro.getBoundingClientRect().bottom + ESPACIO_EXTRA
    container.style.paddingTop = `${altura}px`
    document.documentElement.style.setProperty("--espacio-superior-carta", `${altura}px`)
  }

    actualizarEspacioSuperior()
    window.addEventListener("resize", actualizarEspacioSuperior)

    const observer = new ResizeObserver(actualizarEspacioSuperior)
    observer.observe(filtro)

    return () => {
      window.removeEventListener("resize", actualizarEspacioSuperior)
      observer.disconnect()
    }
  }, [])

useEffect(() => {
  const container = document.querySelector(".mainCardContainer")
  if (!container) return

  let debounceTimer = null

  const areaVisible = (el, espacioSuperior) => {
    const rect = el.getBoundingClientRect()
    const visibleTop = Math.max(rect.top, espacioSuperior)
    const visibleBottom = Math.min(rect.bottom, window.innerHeight)
    return Math.max(0, visibleBottom - visibleTop)
  }

  const detectarCategoriaActiva = () => {
    if (navegandoManualRef.current) return
    const filtro = document.querySelector(".drinkFilter")
    const espacioSuperior = filtro ? filtro.getBoundingClientRect().bottom : 0

    let categoriaConMasVisible = categoriasOrdenadas[0]
    let maxVisible = 0
    categoriasOrdenadas.forEach(categoria => {
      const el = document.getElementById(categoria)
      if (!el) return
      const visible = areaVisible(el, espacioSuperior)
      if (visible > maxVisible) {
        maxVisible = visible
        categoriaConMasVisible = categoria
      }
    })
    setCategoriaActiva(categoriaConMasVisible)
  }

  const alScroll = () => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(detectarCategoriaActiva, 150)
  }

  detectarCategoriaActiva()
  container.addEventListener("scroll", alScroll)
  return () => {
    container.removeEventListener("scroll", alScroll)
    clearTimeout(debounceTimer)
  }
}, [categoriasOrdenadas])

useLayoutEffect(() => {
  if (ordenCambiadoRef.current) {
    const categoria = ordenCambiadoRef.current
    ordenCambiadoRef.current = null
    irAlInicioDeCategoria(categoria)
  }
}, [filtrosPorCategoria])

  return (
    <>
      <DrinkFilter
        categorias={categoriasOrdenadas}
        selectedDrink={categoriaActiva}
        setSelectedDrink={setCategoriaActiva}
        navegandoManualRef={navegandoManualRef}
      />

      <section className="mainCardContainer">
        {categoriasOrdenadas.map(categoria => (
          <DrinkCardNew
            key={categoria}
            categoria={categoria}
            bebidas={drinksByCategoria.get(categoria)}
            filtros={filtrosPorCategoria[categoria] || filtrosDefault}
            setCampo={campo => setCampo(categoria, campo)}
            desactivarFilter={() => desactivarFilter(categoria)}
          />
        ))}

  <Footer footerCarta />
      </section>
    </>
  )
}
