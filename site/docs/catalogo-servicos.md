# Catálogo Vão e exemplos de Serviços

O Banco Dobra continua na abertura da demonstração. Logo abaixo, o Catálogo Vão abre com a Mesa Arco e permite trocar a peça, escolher um acabamento e ampliar a foto. Em Serviços, o visitante pode simular um orçamento no exemplo de arquitetura, pedir orçamento de uma peça e movimentar a fila de um painel fictício. [Prévia local](http://127.0.0.1:4187/) · [Versão anterior](https://github.com/SaymonAbraao/neuron-labs-site/commit/fdf2adb)

## Antes e depois

Em cada comparativo, a versão anterior está à esquerda.

- [Abertura em desktop](evidencias-catalogo/abertura-antes-depois.webp). A cena em repouso preservou a composição aprovada. Na medição do coordenador em desktop e celular, a região comparada ficou dentro da tolerância de soma das diferenças RGB de até 12 por pixel.
- [Foco do título em celular](evidencias-catalogo/foco-antes-depois.webp). O link de salto passou a reservar espaço para exibir o contorno inteiro.
- [Serviços em desktop](evidencias-catalogo/servicos-antes-depois.webp). As descrições agora acompanham exemplos que permitem experimentar uma ação de cada serviço.
- [Catálogo em desktop](evidencias-catalogo/catalogo-desktop.webp), [catálogo em celular](evidencias-catalogo/catalogo-celular.webp), [prévia do celular no desktop](evidencias-catalogo/previa-celular-no-desktop.webp) e [detalhe do Banco Dobra ebanizado](evidencias-catalogo/detalhe-celular.webp).
- [Painel em celular](evidencias-catalogo/painel-servicos-celular.webp) e [clipe do catálogo e dos exemplos](evidencias-catalogo/catalogo-e-servicos-celular.mp4) de 13,2 s a 390 × 844.

## Verificações

| Fluxo | Resultado observado |
| --- | --- |
| Abertura e recarga | A montagem e a inclinação rígida do conjunto corresponderam à versão anterior. A rolagem encaixou a peça nas duas larguras. Recarregar em posição profunda manteve a rolagem com e sem a âncora. |
| Teclado e foco | Após recarregar no topo, Tab mostrou “Pular para o conteúdo” e encerrou a introdução. Enter focou a oferta com 7–8 px acima do contorno. As setas trocaram o acabamento e o painel de Serviços com foco visível. Espaço acionou a ampliação. |
| Peças, acabamentos e detalhe | A ficha abriu com Mesa Arco natural. As quatro combinações de peça e acabamento carregaram fotos distintas, verificadas pelo conteúdo dos arquivos. O zoom de 1,95× mudou o texto alternativo e a legenda da foto. “Ver peça inteira” restaurou a vista. |
| Prévia no desktop | A mesma ficha passou da largura de 1.152 px ao diálogo de 390 px e reorganizou foto e descrição em uma coluna. Tab permaneceu dentro do diálogo. Trocas feitas na prévia voltaram com a ficha. Esc e “Fechar” devolveram o foco ao acionador. A 390 px, a ficha já apareceu na largura natural. |
| Serviços | Linha simulou propostas residenciais e comerciais com escopos distintos. O catálogo compacto mostrou Banco Dobra e Mesa Arco com seus respectivos pedidos simulados. Na oficina, avançar reduziu a fila de 2 para 1 e depois para 0. “Reiniciar fila” restaurou os dois pedidos em espera e anunciou o resultado. |
| Rótulos, links e contraste | As demonstrações têm indicação de conteúdo fictício. Os destinos internos existem e o link entre a prancha de abertura e a coleção focou `#colecao`. Os controles de acabamento e zoom mediram 12:1, a opção ativa “Sistemas web” 5,94:1 e o botão “Reiniciar fila” 11,04:1. |
| Responsividade, toque e movimento reduzido | Sem transbordamento horizontal a 390 ou 1440 px. As seleções e simulações funcionaram com toque emulado. Com movimento reduzido, a composição abriu pronta e os controles continuaram funcionando. A inclinação por ponteiro ficou inativa em toque e com movimento reduzido. |
| Console e build | A rodada final não encontrou erros de console, falhas nas imagens ou destinos internos ausentes. `npm run check` e `npm run build` passaram na verificação do coordenador. |

O QA independente usou Chrome headless via Playwright em 1440 × 900 e 390 × 844 porque o plugin Browser estava indisponível nessa sessão. Toque e preferência de movimento reduzido foram emulados. A revisão de código foi aprovada.

## Ativos e referências

A foto natural do Banco Dobra veio do estudo aprovado. A Mesa Arco natural, os dois acabamentos ebanizados e a ilustração do estúdio Linha foram produzidos para esta rodada e são servidos localmente.

A Ergon orientou a apresentação do resultado por serviço, e a Duck, a proximidade entre trabalho demonstrado e oferta. [Ergon Studio](https://www.ergonstudio.com.br/) · [Duck Design Studio](https://www.duckstudio.design/)
