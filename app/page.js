import Confete from "./confete";

const URL_TABNEWS = "https://www.tabnews.com.br";

// A página é estática e regenerada em segundo plano, no máximo uma vez por
// minuto, em vez de consultar a API do TabNews a cada visita.
export const revalidate = 60;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?strategy=new&page=1&per_page=1`,
      { signal: AbortSignal.timeout(5000) },
    );
    if (!resposta.ok) return null;

    // A API informa o total de conteúdos no cabeçalho de paginação.
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isInteger(total) && total > 0 ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  if (total === null) {
    return "Não foi possível carregar o total de conteúdos agora.";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main className="home">
      <Confete />
      <h1>Em Construção</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        <TotalDeConteudos />
      </p>
      <a href={URL_TABNEWS}>Acessar o TabNews oficial</a>
    </main>
  );
}
