import { moeda, pecas } from './_catalogo';

interface Item {
  nome: string;
  cor: string;
  tamanho: string;
  quantidade: number;
  preco: number;
}

const sacola = new Map<string, Item>();
const fichas = Array.from(document.querySelectorAll<HTMLElement>('[data-ficha]'));
const contagens = document.querySelectorAll('[data-contagem]');
const lista = document.querySelector<HTMLUListElement>('[data-itens]');
const modelo = document.querySelector<HTMLTemplateElement>('#av-item');
const vazia = document.querySelector<HTMLElement>('[data-vazio]');
const subtotal = document.querySelector<HTMLElement>('[data-subtotal]');
const valor = document.querySelector('[data-valor]');
const secaoSacola = document.querySelector<HTMLElement>('#sacola');

function exibirFicha(ficha: HTMLElement) {
  for (const artigo of fichas) artigo.hidden = artigo !== ficha;
}

function lerAncora() {
  const ficha = fichas.find((artigo) => `#${artigo.id}` === location.hash);
  if (ficha) exibirFicha(ficha);
}

function renderizarSacola() {
  if (!lista || !modelo || !vazia || !subtotal || !valor) return;

  let quantidade = 0;
  let soma = 0;
  const fragmento = document.createDocumentFragment();

  for (const [chave, item] of sacola) {
    const elemento = modelo.content.cloneNode(true) as DocumentFragment;
    const nome = elemento.querySelector('[data-nome]');
    const preco = elemento.querySelector('[data-preco]');
    const variante = elemento.querySelector('[data-variante]');
    const remover = elemento.querySelector<HTMLButtonElement>('[data-remover]');

    if (!nome || !preco || !variante || !remover) continue;

    const totalItem = item.preco * item.quantidade;
    nome.textContent = item.nome;
    preco.textContent = moeda.format(totalItem);
    variante.textContent = `${item.cor} · ${item.tamanho} · ${item.quantidade} un.`;
    remover.dataset.remover = chave;
    remover.setAttribute('aria-label', `Remover ${item.nome}, ${item.cor}, ${item.tamanho}`);

    soma += totalItem;
    quantidade += item.quantidade;
    fragmento.append(elemento);
  }

  lista.replaceChildren(fragmento);
  for (const contagem of contagens) contagem.textContent = String(quantidade);

  vazia.hidden = quantidade > 0;
  subtotal.hidden = quantidade === 0;
  valor.textContent = moeda.format(soma);
}

const inicial = fichas[0];
if (inicial) exibirFicha(inicial);
lerAncora();
window.addEventListener('hashchange', lerAncora);

for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-peca-link]')) {
  link.addEventListener('click', (evento) => {
    if (evento.defaultPrevented || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

    const ficha = fichas.find((artigo) => artigo.dataset.ficha === link.dataset.pecaLink);
    if (!ficha) return;
    exibirFicha(ficha);
    ficha.focus({ preventScroll: true });
  });
}

for (const ficha of fichas) {
  const peca = pecas.find((item) => item.id === ficha.dataset.ficha);
  const formulario = ficha.querySelector<HTMLFormElement>('[data-pedido]');
  const foto = ficha.querySelector<HTMLImageElement>('[data-foto-peca]');
  const status = ficha.querySelector<HTMLElement>('[data-status]');
  const verSacola = ficha.querySelector<HTMLElement>('[data-ver-sacola]');

  if (!peca || !formulario || !foto || !status || !verSacola) continue;

  const atualizarFoto = () => {
    const cor = formulario.querySelector<HTMLInputElement>('input[name="cor"]:checked');
    if (!cor?.dataset.foto) return;
    foto.src = cor.dataset.foto;
    foto.alt = `Camiseta ${peca.nome} na cor ${cor.value}`;
  };

  formulario.addEventListener('change', (evento) => {
    const controle = evento.target;
    if (controle instanceof HTMLInputElement && controle.name === 'cor') atualizarFoto();
  });
  atualizarFoto();

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const dados = new FormData(formulario);
    const cor = dados.get('cor');
    const tamanho = dados.get('tamanho');
    if (typeof cor !== 'string' || typeof tamanho !== 'string') return;

    const chave = `${peca.id}:${cor}:${tamanho}`;
    const quantidade = (sacola.get(chave)?.quantidade ?? 0) + 1;
    sacola.set(chave, { nome: peca.nome, preco: peca.preco, cor, tamanho, quantidade });
    renderizarSacola();
    status.textContent = `${peca.nome}, ${cor}, ${tamanho}: ${quantidade} na sacola.`;
    verSacola.hidden = false;
  });
  formulario.hidden = false;
}

lista?.addEventListener('click', (evento) => {
  const controle = evento.target;
  if (!(controle instanceof HTMLButtonElement) || !controle.dataset.remover) return;

  const botoes = Array.from(lista.querySelectorAll<HTMLButtonElement>('[data-remover]'));
  const indice = botoes.indexOf(controle);
  sacola.delete(controle.dataset.remover);
  renderizarSacola();

  const restantes = lista.querySelectorAll<HTMLButtonElement>('[data-remover]');
  const foco = restantes[indice] ?? restantes[indice - 1] ?? secaoSacola;
  foco?.focus();
});
