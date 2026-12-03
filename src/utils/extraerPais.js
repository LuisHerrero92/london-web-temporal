export function extraerPais(crudo) {
  if (!crudo) return null;
  const indice = crudo.indexOf(",");
  const texto = indice === -1 ? crudo : crudo.slice(indice + 1);
  const limpio = texto.trim();
  return limpio || null;
}
