// A rolagem pode encerrar a entrada. A montagem em si usa apenas a linha do tempo CSS.
const root = document.documentElement;
const layout = document.querySelector<HTMLElement>('.hero-layout')!;
const quadro = layout.querySelector<HTMLElement>('.trajeto')!;
const oferta = layout.querySelector<HTMLElement>('#oferta')!;
const convite = layout.querySelector<HTMLElement>('.convite')!;
const rever = layout.querySelector<HTMLButtonElement>('.repetir')!;
const pular = layout.querySelector<HTMLButtonElement>('.pular-montagem')!;
const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
let limite: ReturnType<typeof setTimeout>;

function centralizar() {
  const area = layout.getBoundingClientRect();
  const placa = quadro.getBoundingClientRect();
  quadro.style.setProperty('--centro-x', (area.left + area.width / 2 - placa.left - placa.width / 2) + 'px');
  quadro.style.setProperty('--centro-y', (area.top + area.height / 2 - placa.top - placa.height / 2) + 'px');
}

function concluir() {
  clearTimeout(limite);
  const focoNoControle = document.activeElement === pular || document.activeElement === rever;
  root.classList.remove('preparar', 'em-intro');
  rever.hidden = reduzir.matches;
  if (focoNoControle) (reduzir.matches ? oferta : rever).focus({ preventScroll: true });
  pular.hidden = true;
}

function iniciar() {
  if (reduzir.matches) return concluir();
  const acionadaPorTeclado = document.activeElement === rever;
  centralizar();
  root.classList.add('em-intro');
  root.classList.remove('preparar');
  pular.hidden = false;
  if (acionadaPorTeclado) pular.focus({ preventScroll: true });
  rever.hidden = true;
  document.dispatchEvent(new Event('iniciomontagem'));
  limite = setTimeout(concluir, 6400);
}

for (const grupo of quadro.querySelectorAll('[data-traco], [data-legenda]')) {
  Array.from(grupo.children).forEach((traco, indice) => {
    if (traco instanceof SVGElement) traco.style.setProperty('--atraso', indice * .026 + 's');
  });
}

function interromper() {
  if (root.classList.contains('em-intro')) concluir();
}

pular.addEventListener('click', concluir);
rever.addEventListener('click', iniciar);
convite.addEventListener('animationend', evento => {
  if (evento.animationName === 'revelar-oferta') interromper();
});
for (const tipo of ['pointerdown', 'focusin']) {
  document.addEventListener(tipo, evento => {
    if (!(evento.target instanceof Node && pular.contains(evento.target))) interromper();
  }, { passive: true });
}
document.addEventListener('keydown', evento => {
  if (evento.key !== 'Enter' && evento.key !== ' ') interromper();
});
window.addEventListener('scroll', interromper, { passive: true });
window.addEventListener('wheel', interromper, { passive: true });
window.addEventListener('hashchange', interromper);
window.addEventListener('pagehide', interromper);
window.addEventListener('resize', () => {
  if (root.classList.contains('em-intro')) centralizar();
});
function atualizarPreferencia() {
  document.body.classList.toggle('movimento', !reduzir.matches);
  concluir();
}
reduzir.addEventListener('change', atualizarPreferencia);
document.body.classList.toggle('movimento', !reduzir.matches);
if (root.classList.contains('preparar') && !location.hash && window.scrollY === 0 && document.activeElement === document.body) iniciar();
else concluir();
