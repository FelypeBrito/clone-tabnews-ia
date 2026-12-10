export const metadata = {
  title: "Meu amorzinho",
};

const simbolos = ["❤️", "💖", "💕", "💗", "💘"];

// Valores fixos por índice: mesmo resultado no servidor e no navegador.
const coracoes = Array.from({ length: 30 }, (_, i) => ({
  simbolo: simbolos[i % simbolos.length],
  left: `${(i * 37) % 100}vw`,
  fontSize: `${1 + ((i * 7) % 10) / 4}rem`,
  animationDuration: `${5 + ((i * 3) % 7)}s`,
  animationDelay: `${(i * 13) % 6}s`,
}));

export default function Amor() {
  return (
    <main className="amor">
      <div className="mensagem">
        <p className="linha1">Você é meu amorzinho 💖</p>
        <p className="linha2">Tenho muito orgulho de você!</p>
      </div>
      {coracoes.map(({ simbolo, ...style }, i) => (
        <span key={i} className="coracao" style={style}>
          {simbolo}
        </span>
      ))}
    </main>
  );
}
