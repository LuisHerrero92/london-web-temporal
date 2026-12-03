export const CRITERIOS_ORDEN = [
  { nombre: "PRECIO", campo: "precio" },
  { nombre: "% ALCOHOL", campo: "alcohol" },
  { nombre: "% DULCE", campo: "dulce" },
  { nombre: "% ÁCIDO", campo: "acido" },
  { nombre: "% SALADO", campo: "salado" },
  { nombre: "% PICANTE", campo: "picante" },
  { nombre: "% AHUMADO", campo: "ahumado" },
  { nombre: "% AMARGO", campo: "amargo" },
  { nombre: "% SECO", campo: "seco" },
];

export function tieneValorValido(bebida, campo) {
  const crudo = bebida[campo];
  if (crudo === undefined || crudo === null || crudo === "") return false;
  const numero = parseFloat(String(crudo).replace(",", ".").replace(/[^\d.-]/g, ""));
  return !Number.isNaN(numero);
}
