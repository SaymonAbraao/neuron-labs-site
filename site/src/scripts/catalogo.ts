import { colecao, type Acabamento } from '../data/colecao';

const catalogo = document.querySelector<HTMLElement>('#colecao')!;
const pagina = catalogo.querySelector<HTMLElement>('.catalogo-pagina')!;
const foto = pagina.querySelector<HTMLImageElement>('.foto-catalogo')!;
const legenda = pagina.querySelector<HTMLElement>('.catalogo-legenda')!;
const zoom = pagina.querySelector<HTMLButtonElement>('.catalogo-zoom')!;
const botoes = [...pagina.querySelectorAll<HTMLButtonElement>('[data-escolher-peca]')];
const status = pagina.querySelector<HTMLElement>('.catalogo-status')!;
const amostras = pagina.querySelector<HTMLFieldSetElement>('.amostras')!;
let selecionada: (typeof colecao)[number] = colecao[0];
let acabamento: Acabamento = 'Natural';
let ampliada = false;

function mostrarFoto() {
  foto.src = selecionada.fotos[acabamento];
  const vista = ampliada ? selecionada.detalhe : selecionada.alt;
  foto.alt = vista + ', acabamento ' + acabamento.toLowerCase() + '.';
  foto.style.transformOrigin = selecionada.recorte;
  pagina.classList.toggle('catalogo-ampliado', ampliada);
  legenda.textContent = ampliada ? selecionada.detalhe : 'Vista da peça';
  zoom.firstChild!.textContent = ampliada ? 'Ver peça inteira ' : 'Ampliar detalhe ';
  zoom.querySelector('span')!.textContent = ampliada ? '−' : '＋';
  pagina.querySelector('.produto-orcamento')!.textContent = selecionada.nome + ' · ' + acabamento;
  status.textContent = selecionada.nome + ', ' + acabamento.toLowerCase() + '. ' + legenda.textContent + '.';
}

botoes.forEach((botao, indice) => botao.addEventListener('click', () => {
  selecionada = colecao[indice];
  botoes.forEach(outro => outro.setAttribute('aria-pressed', String(outro === botao)));
  pagina.querySelector('.catalogo-nome')!.textContent = selecionada.nome;
  pagina.querySelector('.catalogo-categoria')!.textContent = selecionada.categoria;
  pagina.querySelector('.catalogo-descricao')!.textContent = selecionada.descricao;
  ampliada = false;
  mostrarFoto();
}));

amostras.addEventListener('change', event => {
  const escolha = event.target;
  if (escolha instanceof HTMLInputElement && (escolha.value === 'Natural' || escolha.value === 'Ebanizado')) {
    acabamento = escolha.value;
    mostrarFoto();
  }
});
zoom.addEventListener('click', () => { ampliada = !ampliada; mostrarFoto(); });

pagina.querySelector<HTMLElement>('.catalogo-indice')!.hidden = false;
zoom.hidden = false;
amostras.hidden = false;

// A mesma ficha ocupa uma coluna estreita na prévia; a seleção e o foco têm um único dono.
const dialogo = catalogo.querySelector<HTMLDialogElement>('.catalogo-dialogo')!;
const abrir = catalogo.querySelector<HTMLButtonElement>('.alternar-previa')!;
const fechar = dialogo.querySelector<HTMLButtonElement>('.fechar-previa')!;
const alojamento = pagina.parentElement!;
const telaLarga = matchMedia('(min-width: 761px)');
abrir.hidden = false;
abrir.addEventListener('click', () => {
  alojamento.style.minHeight = alojamento.offsetHeight + 'px';
  dialogo.append(pagina);
  dialogo.showModal();
  fechar.focus();
});
fechar.addEventListener('click', () => dialogo.close());
dialogo.addEventListener('close', () => {
  alojamento.append(pagina);
  alojamento.style.removeProperty('min-height');
  if (telaLarga.matches) abrir.focus({preventScroll:true});
  else botoes.find(botao => botao.getAttribute('aria-pressed') === 'true')?.focus({preventScroll:true});
});
telaLarga.addEventListener('change', () => {
  if (!telaLarga.matches && dialogo.open) dialogo.close();
});
