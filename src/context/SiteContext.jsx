import React, { createContext, useContext, useState, useEffect } from 'react';

let isFirstLoadDone = false;
let globalData = [];

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [loading, setLoading] = useState(!isFirstLoadDone);
  const [data, setData] = useState(globalData);
  const [mostrarContact, setMostrarContact] = useState(false);

  useEffect(() => {
    if (isFirstLoadDone) return;

    let datosCargados = false;
    let tiempoCumplido = false;

    setTimeout(() => {
      tiempoCumplido = true;
      if (datosCargados) {
        setLoading(false);
      }
    }, 5000);

    fetch("https://script.google.com/macros/s/AKfycbztShKQ32MuED_ftM4fmYC1gYa2n5HjdqsIT5Mu9Gn7W2KqXtzKneg1wM1ywGtf6L_svg/exec")
      .then(res => res.json())
      .then(res => {
        globalData = res;
        setData(res);
        isFirstLoadDone = true;

        datosCargados = true;

        if (tiempoCumplido) {
          setLoading(false);
        }
      })
      .catch(error => {
        console.error("Error en la carga:", error);
        setLoading(false);
      });
  }, []);

  return (
    <SiteContext.Provider value={{ loading, data, mostrarContact, setMostrarContact }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
