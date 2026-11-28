const briefing = document.querySelector<HTMLElement>('.fecho-briefing')!;
const campos = briefing.querySelector<HTMLElement>('.brief-campos')!;
const revisao = briefing.querySelector<HTMLElement>('.brief-revisao')!;
const tipo = briefing.querySelector<HTMLSelectElement>('#tipo-projeto')!;
const negocio = briefing.querySelector<HTMLTextAreaElement>('#negocio-projeto')!;
const objetivo = briefing.querySelector<HTMLTextAreaElement>('#objetivo-projeto')!;
const pergunta = briefing.querySelector<HTMLElement>('#pergunta-projeto')!;
const revisar = briefing.querySelector<HTMLButtonElement>('.revisar-briefing')!;
const editar = briefing.querySelector<HTMLButtonElement>('.editar-briefing')!;
const respostasPorTipo = new Map<string, string>();
let tipoAtual = tipo.value;

const statusCopia = briefing.querySelector<HTMLElement>('.brief-status')!;
const resumo = revisao.querySelector('dl')!;
revisao.querySelector('.copiar-briefing')!.addEventListener('click', async () => {
  const texto = Array.from(resumo.querySelectorAll('dt')).map(titulo =>
    titulo.textContent + '\n' + titulo.nextElementSibling?.textContent
  ).join('\n\n');
  try {
    await navigator.clipboard.writeText(texto);
    statusCopia.textContent = 'Briefing copiado. Você pode colá-lo na conversa.';
  } catch {
    const selecao = window.getSelection();
    const intervalo = document.createRange();
    intervalo.selectNodeContents(resumo);
    selecao?.removeAllRanges();
    selecao?.addRange(intervalo);
    statusCopia.textContent = 'Use a opção Copiar do aparelho para copiar o texto selecionado.';
  }
});

function atualizarTipo() {
  respostasPorTipo.set(tipoAtual, objetivo.value);
  tipoAtual = tipo.value;
  const opcao = tipo.selectedOptions[0];
  pergunta.textContent = opcao.dataset.pergunta!;
  objetivo.placeholder = opcao.dataset.exemplo!;
  objetivo.value = respostasPorTipo.get(tipoAtual) ?? '';
  objetivo.setCustomValidity('');
}

function abrirSistema() {
  if (location.hash !== '#briefing-sistema') return;
  tipo.value = 'sistema';
  atualizarTipo();
  campos.hidden = false;
  revisao.hidden = true;
}

tipo.addEventListener('change', atualizarTipo);
for (const campo of [negocio, objetivo]) {
  campo.addEventListener('input', () => campo.setCustomValidity(''));
}
revisar.addEventListener('click', () => {
  for (const campo of [negocio, objetivo]) {
    campo.setCustomValidity(campo.value.trim() ? '' : 'Preencha esta resposta para revisar o briefing.');
    if (!campo.reportValidity()) return;
  }
  briefing.querySelector('[data-resumo="tipo"]')!.textContent = tipo.selectedOptions[0].text;
  briefing.querySelector('[data-resumo="negocio"]')!.textContent = negocio.value.trim();
  briefing.querySelector('[data-resumo="pergunta"]')!.textContent = pergunta.textContent;
  briefing.querySelector('[data-resumo="objetivo"]')!.textContent = objetivo.value.trim();
  statusCopia.textContent = '';
  campos.hidden = true;
  revisao.hidden = false;
  revisao.querySelector('h3')!.focus();
});
editar.addEventListener('click', () => {
  revisao.hidden = true;
  campos.hidden = false;
  tipo.focus();
});
atualizarTipo();
abrirSistema();
window.addEventListener('hashchange', abrirSistema);
document.addEventListener('click', event => {
  if (location.hash === '#briefing-sistema' && event.target instanceof Element && event.target.closest('a[href="#briefing-sistema"]')) abrirSistema();
});
revisar.hidden = false;
export {};
