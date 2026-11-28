const campo = document.querySelector<HTMLTextAreaElement>('#rascunho')!;
const baixar = document.querySelector<HTMLButtonElement>('.salvar')!;
const retorno = document.querySelector<HTMLElement>('.retorno')!;

baixar.hidden = false;
baixar.addEventListener('click', () => {
  const resumo = campo.value.trim();
  if (!resumo) {
    retorno.textContent = 'Escreva uma ideia antes de baixar.';
    campo.focus();
    return;
  }
  const arquivo = new Blob(['Meu projeto de site\n\n', resumo], {type: 'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(arquivo);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'meu-projeto-de-site.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 15000);
  retorno.textContent = 'Download do rascunho solicitado.';
});
campo.addEventListener('input', () => { retorno.textContent = ''; });
