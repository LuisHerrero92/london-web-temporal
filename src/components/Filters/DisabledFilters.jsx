import React from "react";
import "./FilterStyles.css";

export default function DisabledFilters({desactivarFilter}) {
  return (
    <>
      
        <p>ESTO SIN FILTROS NO MOLA. TAMPOCO TUS FOTOS</p>
        <p>
  PARA DISFRUTAR DE LA CARTA, PUEDES{" "}
  <span
    className="linkReactivar"
    role="button"
    tabIndex={0}
    onClick={desactivarFilter}
  >
    VOLVER A ACTIVAR LOS FILTROS
  </span>{" "}
  EN CUALQUIER MOMENTO
</p>

        <p>MIENTRAS TANTO, SI TE HA GUSTADO LA EXPERIENCIA, PUEDES DEJAR UNA{" "}
          <a
                href="https://search.google.com/local/writereview?placeid=ChIJvyhbu6BIYA0RVOG9OgN7lHU"
                target="_blank"
                rel="noopener noreferrer"
                className="linkResena">RESEÑA EN GOOGLE</a></p>

    </>
  );
}