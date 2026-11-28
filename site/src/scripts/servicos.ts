export {};

function vincularEscolha(grupo: HTMLElement) {
  const selecao = grupo.querySelector('select');
  const radios = [...grupo.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const opcoes = selecao
    ? [...selecao.options].map(opcao => ({ alvos: [opcao.value], ativa: () => opcao.selected }))
    : radios.map(radio => ({ alvos: radio.getAttribute('aria-controls')!.split(' '), ativa: () => radio.checked }));

  function exibirSelecao() {
    for (const opcao of opcoes) {
      for (const id of opcao.alvos) {
        const painel = document.getElementById(id);
        if (painel) painel.hidden = !opcao.ativa();
      }
    }
  }

  exibirSelecao();
  grupo.hidden = false;
  grupo.addEventListener('change', exibirSelecao);
  window.addEventListener('pageshow', exibirSelecao);
}

document.querySelectorAll<HTMLElement>('#servicos [data-escolha]').forEach(vincularEscolha);

const oficina = document.querySelector<HTMLElement>('#exemplo-sistema')!;
const pedidos = [...oficina.querySelectorAll<HTMLTableRowElement>('tbody tr')];
const situacaoInicial = pedidos.map(pedido => pedido.dataset.iniciado === 'true');
const botao = oficina.querySelector<HTMLButtonElement>('[data-avancar]')!;
const retorno = oficina.querySelector<HTMLElement>('[data-resultado]')!;
const aguardando = oficina.querySelector<HTMLElement>('[data-aguardando]')!;
const andamento = oficina.querySelector<HTMLElement>('[data-andamento]')!;

function situacao(pedido: HTMLTableRowElement, iniciado: boolean) {
  pedido.dataset.iniciado = String(iniciado);
  pedido.cells[1].textContent = iniciado ? 'Em andamento' : 'Na fila';
}

botao.hidden = false;
botao.addEventListener('click', () => {
  const proximo = pedidos.find(pedido => pedido.dataset.iniciado === 'false');
  if (proximo) {
    situacao(proximo, true);
    retorno.textContent = 'Pedido em andamento: ' + proximo.cells[0].textContent + '.';
  } else {
    pedidos.forEach((pedido, i) => situacao(pedido, situacaoInicial[i]));
    retorno.textContent = 'Fila de demonstração reiniciada.';
  }
  const restantes = pedidos.filter(pedido => pedido.dataset.iniciado === 'false').length;
  aguardando.textContent = String(restantes);
  andamento.textContent = String(pedidos.length - restantes);
  botao.textContent = restantes ? 'Iniciar próximo pedido' : 'Reiniciar fila';
});
