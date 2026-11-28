const formulario = document.querySelector<HTMLFormElement>('#turno-formulario');
const servico = document.querySelector<HTMLSelectElement>('#turno-servico');
const dias = document.querySelector<HTMLElement>('#turno-dias');
const horarios = document.querySelector<HTMLElement>('#turno-horarios');
const instrucao = document.querySelector<HTMLElement>('#turno-instrucao');
const status = document.querySelector<HTMLElement>('#turno-status');
const resultado = document.querySelector<HTMLElement>('#turno-resultado');
const tituloResultado = document.querySelector<HTMLElement>('#turno-confirmacao-titulo');
const resumoServico = document.querySelector<HTMLElement>('#turno-resumo-servico');
const resumoData = document.querySelector<HTMLElement>('#turno-resumo-data');
const resumoValor = document.querySelector<HTMLElement>('#turno-resumo-valor');
const nova = document.querySelector<HTMLButtonElement>('#turno-nova');
const semJS = document.querySelector<HTMLElement>('#turno-sem-js');

export {};

const dataCompleta = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full' });
const diaCurto = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' });
const diaMes = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' });

function inicioDoDia() {
  const agora = new Date();
  agora.setHours(0, 0, 0, 0);
  return agora;
}

function datasDisponiveis() {
  const data = inicioDoDia();
  const proximas: Date[] = [];
  while (proximas.length < 6) {
    data.setDate(data.getDate() + 1);
    if (data.getDay() >= 2) proximas.push(new Date(data));
  }
  return proximas;
}

function horariosDisponiveis(data: Date, duracao: number) {
  const sabado = data.getDay() === 6;
  const fechamento = sabado ? 15 * 60 : 19 * 60;
  const alternar = data.getDate() % 2 === 0 ? 0 : 30;
  const inicios = sabado ? [540, 600, 660, 720, 780, 840] : [540, 630, 720, 840, 930, 1020, 1080];
  return inicios
    .map((inicio) => inicio + alternar)
    .filter((inicio) => inicio + duracao <= fechamento)
    .map((inicio) => `${String(Math.floor(inicio / 60)).padStart(2, '0')}:${String(inicio % 60).padStart(2, '0')}`);
}

function opcao(nome: string, valor: string, acessivel: string, textos: string[]) {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'radio';
  input.name = nome;
  input.value = valor;
  input.required = true;
  input.setAttribute('aria-label', acessivel);

  const linhas = textos.map((texto, indice) => {
    const span = document.createElement('span');
    if (nome === 'data' && indice === 0) span.className = 'turno-dia-curto';
    span.textContent = texto;
    span.setAttribute('aria-hidden', 'true');
    return span;
  });

  label.append(input, ...linhas);
  return label;
}

if (formulario && servico && dias && horarios && instrucao && status && resultado && tituloResultado
    && resumoServico && resumoData && resumoValor && nova && semJS) {
  const dataSelecionada = () => {
    const data = dias.querySelector<HTMLInputElement>('input:checked');
    return data ? new Date(Number(data.value)) : undefined;
  };
  const preencherDias = () => {
    dias.replaceChildren(...datasDisponiveis().map((data) => (
      opcao('data', String(data.getTime()), dataCompleta.format(data), [diaCurto.format(data), diaMes.format(data)])
    )));
  };
  const atualizarHorarios = () => {
    const data = dataSelecionada();
    const minutos = Number(servico.selectedOptions[0]?.dataset.minutos);
    const opcoes = data && minutos ? horariosDisponiveis(data, minutos) : [];
    horarios.replaceChildren(...opcoes.map((hora) => opcao('horario', hora, hora, [hora])));
    instrucao.hidden = opcoes.length > 0;
    status.textContent = opcoes.length ? `${opcoes.length} horários disponíveis na simulação.` : '';
  };

  servico.addEventListener('change', atualizarHorarios);
  dias.addEventListener('change', atualizarHorarios);
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const data = dataSelecionada();
    const hora = horarios.querySelector<HTMLInputElement>('input:checked')?.value;
    const escolhido = servico.selectedOptions[0]?.dataset;
    if (!data || !hora || !escolhido?.minutos) return;

    if (data <= inicioDoDia()) {
      preencherDias();
      atualizarHorarios();
      status.textContent = 'Essa data passou. Escolha uma das novas datas disponíveis.';
      dias.querySelector('input')?.focus();
      return;
    }

    resumoServico.textContent = escolhido.nome ?? '';
    resumoData.textContent = `${dataCompleta.format(data)}, às ${hora}`;
    resumoValor.textContent = `${escolhido.minutos} min · ${escolhido.preco}`;
    formulario.hidden = true;
    resultado.hidden = false;
    tituloResultado.focus();
  });

  nova.addEventListener('click', () => {
    formulario.reset();
    preencherDias();
    atualizarHorarios();
    resultado.hidden = true;
    formulario.hidden = false;
    servico.focus();
  });

  preencherDias();
  semJS.hidden = true;
  formulario.hidden = false;
}
