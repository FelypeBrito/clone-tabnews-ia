"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Baixado só quando for renderizado: fica fora do JS inicial e nem é
// carregado por quem prefere movimento reduzido.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  // O tamanho da janela só existe no navegador, então o confete é
  // renderizado apenas depois da hidratação.
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function atualizarTamanho() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <ReactConfetti
      {...tamanho}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
