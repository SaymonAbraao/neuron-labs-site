# Abertura em movimento · prévia para aprovação

O protótipo cobre a abertura e o primeiro projeto. A revisão começa pelo desenho do catálogo Vão no centro. A oferta e o botão entram quando as camadas chegam à posição de apresentação. A direção foi trabalhada com GPT-6.2 Astra em raciocínio alto e a skill local frontend-app-builder. Os estudos A e B ficam registrados na [primeira rodada](etapa-2.md).

## Experimentar

Abra a [prévia no Mac](http://127.0.0.1:4186/montagem/) ou o [arquivo de entrada](../estudos/montagem/index.html). Se o servidor tiver sido encerrado, rode na raiz deste projeto:

```sh
python3 -m http.server 4186 --bind 127.0.0.1 --directory site/estudos
```

1. Acompanhe a construção do catálogo no centro: linhas de composição, letras de Vão e Banco Dobra, silhueta do banco e veios da madeira. O papel cai primeiro e a página com fotografia cai em seguida. As folhas se afastam enquanto o conjunto se desloca para a lateral no desktop ou para baixo no celular. O título e o botão entram por último. “Rever montagem” repete a sequência e “Pular montagem” vai ao quadro final.
2. No desktop, mova o mouse sobre pontos diferentes da folha. A ponta acompanha o gesto com inércia e as placas se inclinam juntas na direção do cursor. Ao sair, o papel volta ao repouso. Role para encaixar as camadas no catálogo do estúdio fictício Vão. O caminho é reversível. “Ver demonstração” leva direto ao resultado.
3. Alterne entre “Peça inteira” e “Ver detalhe” para aproximar o encaixe de madeira do Banco Dobra.
4. Abra “Conversar sobre meu site”. O briefing funciona como rascunho temporário e permite baixar um arquivo de texto no aparelho. O destino comercial ainda depende de confirmação. Fechar o diálogo preserva o rascunho até recarregar a página.

O [clipe móvel](../estudos/evidencias/montagem-celular.mp4) mostra a sequência e o encaixe por toque emulado a 390 × 844. O [clipe de desktop](../estudos/evidencias/montagem-desktop.mp4) registra a entrada e a versão anterior da resposta ao mouse. A página carrega apenas os recursos da interface. O vídeo é um arquivo de revisão separado.

## Movimento e referências

A mesma composição de catálogo percorre a abertura e a seção de projeto. A guia usa 44 caminhos SVG com contornos de letras, margens e desenho da peça. A perspectiva de repouso é de −1° no plano, deixando o título da camada de desenho visível. O peso do cursor inclina o conjunto rígido até 3° por eixo, de acordo com a distância ao centro. A posição da rolagem nativa determina o encaixe. Em movimento reduzido, a abertura já mostra a composição pronta. O catálogo, os enquadramentos e o briefing continuam disponíveis.

A observação no navegador capturou o logo central da Ergon, a oferta com uma esfera lateral e, após rolar, a esfera reposicionada atrás do texto. Na página de projetos, apareceram prévias de interface com títulos e descrições. Na Duck, o primeiro quadro observado já trazia oferta e CTAs sobre amarelo. Ao rolar, surgiu um painel preto e, dentro da apresentação de sites, os exemplos Arca e Laghetto. A sequência da Neuron usa a continuidade entre seções e torna a montagem de uma página o assunto da animação. [Ergon Studio](https://www.ergonstudio.com.br/) · [Duck Design Studio](https://www.duckstudio.design/)

## Verificação

| Fluxo | Resultado observado |
| --- | --- |
| Desktop, 1440 × 900 | O desenho começa no centro, seguido do papel, da página pronta, do deslocamento e da oferta. A pressão acompanhou lados opostos da folha e voltou ao repouso. Na rolagem, a folha chega ao retângulo final com a transformação zerada. O seletor muda o enquadramento e seu estado acessível. |
| Celular, 390 × 844 | A entrada se reorganizou na vertical. Um gesto de toque emulado avançou a página e encerrou a introdução imediatamente. Após a correção da distância, o catálogo alinhou ao destino. A âncora também funciona. Sem transbordamento horizontal. |
| Movimento reduzido | Teste com a preferência emulada confirmou a composição estática, ausência de animações ativas e seletor da peça funcional. |
| Teclado e briefing | Esc pula a montagem. Após repetir a sequência em uma janela de 390 × 400, o título visível recebeu foco quando o botão de replay estava fora da tela. O diálogo de briefing recebe foco e Esc o devolve ao acionador. O download gerou TXT com o conteúdo digitado. O link direto ao briefing também foi conferido a 320 px. |
| Legibilidade | Contraste de texto/fundo de 5,94:1 para a oferta e 9,82:1 no CTA. O indicador de foco tem cor própria na abertura e no seletor de enquadramento. |
| Console e recursos | Nenhum erro de aplicação na rodada isolada. O Chrome com extensões registrou mensagem de uma extensão alheia à prévia. Recursos servidos localmente, com a Inter e a imagem de mobiliário já presentes no projeto. |

A revisão visual usou Chrome no Mac. QA independente com frontend-testing-debugging usou Chrome com toque e preferência de movimento emulados. O revisor-seguranca verificou o fluxo do rascunho, a indicação de foco e o anúncio do download. O teste cobre o protótipo estático, sem medição de FPS em aparelho físico.

Arquivos de autoria: [HTML](../estudos/montagem/index.html), [estilos e animações](../estudos/montagem/estudo.css), [sequência e rolagem](../estudos/montagem/montagem.js) e [pressão do mouse](../estudos/montagem/pressao.js).
