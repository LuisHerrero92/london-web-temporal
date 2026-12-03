import React, { useId, useRef, useState, useLayoutEffect } from "react";

function contrastar(valor, gamma = 0.5) {
  const n = Math.max(0, Math.min(1, valor / 100));
  const centrado = n - 0.5;
  const signo = Math.sign(centrado);
  const estirado = (signo * Math.pow(Math.abs(centrado) * 2, gamma)) / 2;
  return (0.5 + estirado) * 100;
}

function colorPorValor(valor) {
  const bajo = [242, 247, 225];
  const medio = [255, 140, 60];
  const alto = [255, 43, 15];
  const t = Math.max(0, Math.min(1, valor / 100));
  let origen, destino, t2;
  if (t < 0.5) {
    origen = bajo;
    destino = medio;
    t2 = t / 0.5;
  } else {
    origen = medio;
    destino = alto;
    t2 = (t - 0.5) / 0.5;
  }
  const mezcla = origen.map((c, i) => Math.round(c + (destino[i] - c) * t2));
  return `rgb(${mezcla[0]}, ${mezcla[1]}, ${mezcla[2]})`;
}

export default function GraficoSabores({ sabores }) {
  const datos = sabores;
  const n = datos.length;
  const contenedorRef = useRef(null);
  const [dimensiones, setDimensiones] = useState({ width: 450, height: 35 });
  const { width, height } = dimensiones;

  useLayoutEffect(() => {
    if (!contenedorRef.current) return;
    const medir = () => {
      const rect = contenedorRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) setDimensiones({ width: rect.width, height: rect.height });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(contenedorRef.current);
    return () => ro.disconnect();
  }, []);

  const centroY = height / 2;
  const radioMax = height / 2 - 2;
  const radioMin = height * 0.2;
  const margenCapuchon = radioMin;
  const anchoRect = (width - margenCapuchon * 2) / n;

  const charsMax = Math.max(...datos.map((s) => s.label.length));
  const fontSize = Math.max(9, Math.min(16, (anchoRect * 0.9) / (charsMax * 0.56)));

  const rects = datos.map((s, i) => {
    const centro = margenCapuchon + anchoRect * (i + 0.5);
    return {
      label: s.label,
      value: s.value,
      centro,
      izq: centro - anchoRect / 4,
      der: centro + anchoRect / 4,
      r: radioMin + (contrastar(s.value) / 100) * (radioMax - radioMin),
      color: colorPorValor(s.value),
    };
  });

  const comandos = [];

  comandos.push(`M ${rects[0].izq} ${centroY - rects[0].r}`);
  comandos.push(`L ${rects[0].der} ${centroY - rects[0].r}`);
  for (let i = 1; i < n; i++) {
    const prev = rects[i - 1];
    const act = rects[i];
    const midX = (prev.der + act.izq) / 2;
    const yPrev = centroY - prev.r;
    const yAct = centroY - act.r;
    comandos.push(`C ${midX} ${yPrev}, ${midX} ${yAct}, ${act.izq} ${yAct}`);
    comandos.push(`L ${act.der} ${yAct}`);
  }

  const ultimo = rects[n - 1];
  comandos.push(`A ${ultimo.r} ${ultimo.r} 0 0 1 ${ultimo.der} ${centroY + ultimo.r}`);

  comandos.push(`L ${rects[n - 1].izq} ${centroY + rects[n - 1].r}`);
  for (let i = n - 2; i >= 0; i--) {
    const sig = rects[i + 1];
    const act = rects[i];
    const midX = (sig.izq + act.der) / 2;
    const ySig = centroY + sig.r;
    const yAct = centroY + act.r;
    comandos.push(`C ${midX} ${ySig}, ${midX} ${yAct}, ${act.der} ${yAct}`);
    comandos.push(`L ${act.izq} ${yAct}`);
  }

  const primero = rects[0];
  comandos.push(`A ${primero.r} ${primero.r} 0 0 1 ${primero.izq} ${centroY - primero.r}`);
  comandos.push("Z");

  const ruta = comandos.join(" ");
  const gradientId = `gradienteSabores-${useId()}`;

  return (
    <svg
      ref={contenedorRef}
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1={centroY} x2={width} y2={centroY}>
          {rects.map((r, i) => (
            <React.Fragment key={i}>
              <stop offset={r.izq / width} stopColor={r.color} />
              <stop offset={r.der / width} stopColor={r.color} />
            </React.Fragment>
          ))}
        </linearGradient>
      </defs>

      <path d={ruta} fill={`url(#${gradientId})`} />

      {rects.map((r, i) => (
        <text
          key={i}
          x={r.centro}
          y={centroY}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="HankenGrotesk"
          fontSize={fontSize}
          fontWeight="bold"
          fill="#1a1a1a"
        >
          {r.label}
        </text>
      ))}
    </svg>
  );
}
