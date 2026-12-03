import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "./DrinkFilterStyles.css";
import { obtenerEspacioSuperior } from "../../utils/espacioCarta";

export default function DrinkFilter({categorias, selectedDrink, setSelectedDrink, navegandoManualRef}) {
  const [swiper, setSwiper] = useState(null);
  const sincronizandoRef = useRef(false);

  const indiceActivo = categorias.findIndex(
    (categoria) => categoria.toLowerCase() === selectedDrink.toLowerCase()
  );

  useEffect(() => {
  if (!swiper) return;
  const destino = indiceActivo === -1 ? 0 : indiceActivo;
  if (swiper.realIndex !== destino) {
    sincronizandoRef.current = true;
    swiper.slideTo(destino);
  }
}, [indiceActivo, swiper]);


const irASeccion = (categoria) => {
  setSelectedDrink(categoria);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const target = document.getElementById(categoria.toLowerCase());
      const container = document.querySelector(".mainCardContainer");
      if (target && container) {
        const espacioSuperior = obtenerEspacioSuperior();
        const destino =
          target.getBoundingClientRect().top -
          container.getBoundingClientRect().top +
          container.scrollTop -
          espacioSuperior;
        if (navegandoManualRef) navegandoManualRef.current = true;
        const liberar = () => {
          if (navegandoManualRef) navegandoManualRef.current = false;
          container.removeEventListener("scrollend", liberar);
        };
        container.addEventListener("scrollend", liberar);
        setTimeout(liberar, 1000);
        container.scrollTo({ top: destino, behavior: "smooth" });
      }
    });
  });
};

  return (
    <Swiper
      className="drinkFilter"
      onSwiper={setSwiper}
      slidesPerView="auto"
      spaceBetween={26}
      centeredSlides={true}
      slideToClickedSlide={true}
      initialSlide={indiceActivo === -1 ? 0 : indiceActivo}
      onRealIndexChange={({ realIndex }) => {
        if (sincronizandoRef.current) {
          sincronizandoRef.current = false;
          return;
        }
        irASeccion(categorias[realIndex]);
      }}
      speed={700}
    >
      {categorias.map((categoria) => (
        <SwiperSlide
          key={categoria}
          className={`drinkFilterSlide ${selectedDrink.toLowerCase() === categoria.toLowerCase() ? "selectDrink" : ""}`}
        >
          {categoria.toUpperCase()}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
