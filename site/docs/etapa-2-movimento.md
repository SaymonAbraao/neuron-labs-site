# Abertura em movimento · prévia para aprovação

O protótipo cobre a abertura e o primeiro projeto. A Neuron Labs apresenta sites sob medida desde o primeiro quadro. A direção foi trabalhada com GPT-6.2 Astra em raciocínio alto e a skill local frontend-app-builder. Os estudos A e B ficam registrados na [primeira rodada](etapa-2.md).

## Experimentar

Abra a [prévia no Mac](http://127.0.0.1:4186/montagem/) ou o [arquivo de entrada](../estudos/montagem/index.html). Se o servidor tiver sido encerrado, rode na raiz deste projeto:

```sh
python3 -m http.server 4186 --bind 127.0.0.1 --directory site/estudos
```

1. Veja o traço, o papel e a fotografia se montarem. “Rever montagem” repete a entrada.
2. Role para encaixar as camadas no catálogo do estúdio fictício Vão. O caminho é reversível. “Ver demonstração” leva direto ao resultado.
3. Alterne entre “Peça inteira” e “Ver detalhe” para aproximar o encaixe de madeira do Banco Dobra.
4. Abra “Conversar sobre meu site”. O briefing funciona como rascunho temporário e permite baixar um arquivo de texto no aparelho. O destino comercial ainda depende de confirmação. Fechar o diálogo preserva o rascunho até recarregar a página.

O [clipe da versão móvel](../estudos/evidencias/montagem-celular.mp4) é uma gravação do navegador emulado a 390 × 844. A página carrega apenas os recursos da interface. O vídeo é um arquivo de revisão separado.

## Movimento e referências

A mesma composição de catálogo percorre a abertura e a seção de projeto. A diagonal ciano liga os terminais de um desenho de estrutura, a fotografia entra no recorte e a perspectiva desaparece à medida que a folha alcança o destino. A posição da rolagem nativa determina o encaixe. Em movimento reduzido, a abertura já mostra a composição pronta. O catálogo, os enquadramentos e o briefing continuam disponíveis.

A observação no navegador capturou o logo central da Ergon, a oferta com uma esfera lateral e, após rolar, a esfera reposicionada atrás do texto. Na página de projetos, apareceram prévias de interface com títulos e descrições. Na Duck, o primeiro quadro observado já trazia oferta e CTAs sobre amarelo. Ao rolar, surgiu um painel preto e, dentro da apresentação de sites, os exemplos Arca e Laghetto. A sequência da Neuron usa a continuidade entre seções e torna a montagem de uma página o assunto da animação. [Ergon Studio](https://www.ergonstudio.com.br/) · [Duck Design Studio](https://www.duckstudio.design/)

## Verificação

| Fluxo | Resultado observado |
| --- | --- |
| Desktop, 1440 × 900 | Oferta e CTA visíveis desde a entrada. A folha chega ao retângulo final com a transformação zerada. O seletor muda o enquadramento e seu estado acessível. |
| Celular, 390 × 844 | Um gesto de toque emulado avançou a página. Após a correção da distância, o catálogo alinhou ao destino. A âncora também funciona. Sem transbordamento horizontal. |
| Movimento reduzido | Teste com a preferência emulada confirmou a composição estática, ausência de animações ativas e seletor da peça funcional. |
| Teclado e briefing | O diálogo recebe foco e Esc o devolve ao acionador. O download gerou TXT com o conteúdo digitado. O link direto ao briefing também foi conferido a 320 px. |
| Legibilidade | Contraste de texto/fundo de 5,94:1 para a oferta e 9,82:1 no CTA. O indicador de foco tem cor própria na abertura e no seletor de enquadramento. |
| Console e recursos | Nenhum erro de aplicação na rodada isolada. O Chrome com extensões registrou mensagem de uma extensão alheia à prévia. Recursos servidos localmente, com a Inter e a imagem de mobiliário já presentes no projeto. |

A revisão visual usou Chrome no Mac. QA independente com frontend-testing-debugging usou Chrome com toque e preferência de movimento emulados. O revisor-seguranca verificou o fluxo do rascunho, a indicação de foco e o anúncio do download. O teste cobre o protótipo estático, sem medição de FPS em aparelho físico.

Arquivos de autoria: [HTML](../estudos/montagem/index.html), [estilos e animações](../estudos/montagem/estudo.css) e [rolagem e interações](../estudos/montagem/montagem.js).
