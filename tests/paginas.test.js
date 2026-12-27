import { expect, inject, test } from "vitest";

const url = inject("url");

test('A home retorna 200 e mostra "Em Construção"', async () => {
  const resposta = await fetch(url);

  expect(resposta.status).toBe(200);
  // Confere o <h1>, porque o <title> também contém esse texto.
  expect(await resposta.text()).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
});

test("Um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${url}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
