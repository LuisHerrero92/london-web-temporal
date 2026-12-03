// Fuente única del hueco que debe dejarse debajo de la cabecera fija
// (drinkFilter, que es lo único sticky ahora) al saltar a una sección.
export const ESPACIO_EXTRA = 14;

export function obtenerEspacioSuperior() {
  const filtro = document.querySelector(".drinkFilter");
  return filtro ? filtro.getBoundingClientRect().bottom + ESPACIO_EXTRA : 0;
}
