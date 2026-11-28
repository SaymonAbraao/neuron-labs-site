# Demos e canais comerciais

[Prévia local da Neuron Labs](http://127.0.0.1:4188/) · [Vitrine](http://127.0.0.1:4188/#vitrine) · [Sobre nós](http://127.0.0.1:4188/#sobre)

## Capturas

As imagens das primeiras dobras usadas na vitrine foram capturadas nas próprias rotas compiladas. Os capítulos de Soluções levam à primeira conversa, à agenda ou à ficha de produto de cada exemplo.

| Página | Desktop · 1440 × 900 | Celular · 390 × 844 |
| --- | --- | --- |
| Clara Psicologia | [Primeira dobra](../../public/previas/clara-1440.webp) · [Página inteira](clara-completa-1440.webp) | [Primeira dobra](../../public/previas/clara-390.webp) · [Página inteira](clara-completa-390.webp) |
| Turno Barbearia | [Primeira dobra](../../public/previas/turno-1440.webp) · [Página inteira](turno-completa-1440.webp) | [Primeira dobra](../../public/previas/turno-390.webp) · [Página inteira](turno-completa-390.webp) |
| Avesso | [Primeira dobra](../../public/previas/avesso-1440.webp) · [Página inteira](avesso-completa-1440.webp) | [Primeira dobra](../../public/previas/avesso-390.webp) · [Página inteira](avesso-completa-390.webp) |
| Soluções | [Desktop](solucoes-1440.webp) | [Celular](solucoes-390.webp) |
| Vitrine | [Desktop](vitrine-1440.webp) | [Celular](vitrine-390.webp) |
| Sobre nós | [Desktop](sobre-1440.webp) | [Celular](sobre-390.webp) |
| Rodapé | [Desktop](rodape-1440.webp) | [Celular](rodape-390.webp) |

## Fluxos verificados

- **Clara.** Escolher Online mostra como seria a conversa por vídeo. Escolher Presencial volta à apresentação do consultório. O site usa uma personagem fictícia e funciona sem pedir informações pessoais. [Formatos](clara-detalhe-390.webp)
- **Turno.** Serviço e dia determinam os horários. A confirmação local identifica o serviço escolhido, o horário, a duração e o valor da simulação. É possível recomeçar. [Confirmação](turno-confirmacao.webp)
- **Avesso.** Cada uma das três peças tem duas fotografias de cores diferentes e quatro tamanhos. A sacola agrupa variantes iguais, calcula subtotal, permite remover itens e se esvazia ao recarregar. [Sacola](avesso-sacola.webp)
- **Estúdio.** Revisão e edição preservam o rascunho na página. A cópia foi testada com a API de clipboard simulada e com recusa de acesso. O segundo caso seleciona o resumo para cópia manual. A URL de WhatsApp é independente do briefing.
- **Destinos.** O QA conferiu os endereços autorizados diretamente nos links sem abrir conversas nem enviar mensagens. O ícone de Gmail será renderizado quando o campo opcional de e-mail público estiver preenchido em `src/data/contato.ts`.
- **Compatibilidade.** As rotas Linha, Campo e Vão continuam acessíveis na vitrine. As verificações usaram Chrome em desktop e toque emulado no celular, com teclado, âncoras, movimento reduzido, JavaScript desligado, console e largura da página.

## Imagens e revisão

O retrato fictício de Clara, a cena da barbearia e a campanha da Avesso foram gerados com ImageGen para estes conceitos. Os dois enquadramentos da campanha Avesso partem da mesma personagem e peça. As seis fotos de produto são recortes de uma composição original criada para as variações da loja. Todos os arquivos são servidos pelo próprio site. [Ativos e licença da fonte da Turno](../../src/pages/demos/turno/_ATIVOS.md)

O revisor independente identificou pouco contraste no foco dos controles sobre o painel verde da Clara. O contorno passou a usar o creme da página. A checagem de tipos terminou sem diagnósticos e o build estático gerou sete rotas.
