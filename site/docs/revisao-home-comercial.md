# Revisão da home comercial

Verificação independente da reformulação com a versão anterior `1698a5c` como referência. A prévia serviu a implementação da branch `revisao/home-comercial-multissetorial`. [Prévia no Mac](http://127.0.0.1:4188/) · [Implementação verificada](https://github.com/SaymonAbraao/neuron-labs-site/commit/8590888a340aac8790a3ccf27bc888f8d9102256)

## Respostas às três perguntas

1. **Quem vê só a abertura e o bloco seguinte consegue dizer o que a Neuron Labs vende sem mencionar móveis?** Sim, pela leitura técnica da página. Já no primeiro quadro, o título identifica “Sites sob medida para empresas”, a descrição diz que a Neuron Labs desenha e desenvolve páginas e os dois CTAs aparecem enquanto a montagem acontece. Em seguida, Soluções explica como um institucional apresenta a empresa, uma landing page capta interesse e um catálogo organiza produtos. “Vão / Catálogo fictício” identifica a peça junto da imagem. [Primeiro quadro em desktop](evidencias-home-comercial/desktop-primeiro-antes-depois.webp) · [Primeiro quadro em celular](evidencias-home-comercial/celular-primeiro-antes-depois.webp) · [Soluções](evidencias-home-comercial/solucoes-desktop.webp)
2. **As demos são diferentes entre si e usam fluxos que funcionam?** Sim. Linha troca o escopo residencial pelo comercial e prepara o respectivo rascunho. Campo abre o programa e dúvidas, registra interesse localmente, mantém a escolha ao recarregar e permite removê-la. Vão troca entre duas peças e dois acabamentos, amplia a foto e atualiza o orçamento local com a seleção. Saí da vitrine para cada rota e voltei ao respectivo projeto nas duas larguras. [Vitrine em Campo](evidencias-home-comercial/vitrine-campo-desktop.webp) · [Linha](evidencias-home-comercial/demo-linha-desktop.webp) · [Campo](evidencias-home-comercial/demo-campo-desktop.webp) · [Vão](evidencias-home-comercial/demo-vao-desktop.webp)
3. **A página adiciona conteúdo e utilidade em vez de só ganhar altura?** Sim. A altura passou de 4.920 a 5.658 px no desktop e de 4.764 a 6.640 px no celular. Os capítulos acrescentados permitem comparar os três estados de uma página, abrir o programa e ler parte de uma aula, conferir os entregáveis, esclarecer quatro dúvidas e preparar um briefing específico por tipo de projeto. O resumo permanece na página e pode ser editado. [Comparador com programa](evidencias-home-comercial/processo-programa-celular.webp) · [Dúvidas](evidencias-home-comercial/faq-celular.webp) · [Briefing revisado](evidencias-home-comercial/briefing-celular.webp)

As respostas se baseiam na leitura e no uso da interface durante o QA.

## Antes e depois

Nos comparativos, o antes está à esquerda. Cada imagem de origem tem 1440 × 900 no desktop ou 390 × 844 no celular.

| Dispositivo | Primeiro quadro | Em repouso | Página inteira antes | Página inteira depois |
| --- | --- | --- | --- | --- |
| Desktop | [Comparar](evidencias-home-comercial/desktop-primeiro-antes-depois.webp) | [Comparar](evidencias-home-comercial/desktop-repouso-antes-depois.webp) | [Abrir](evidencias-home-comercial/desktop-pagina-anterior.webp) | [Abrir](evidencias-home-comercial/desktop-pagina-atual.webp) |
| Celular | [Comparar](evidencias-home-comercial/celular-primeiro-antes-depois.webp) | [Comparar](evidencias-home-comercial/celular-repouso-antes-depois.webp) | [Abrir](evidencias-home-comercial/celular-pagina-anterior.webp) | [Abrir](evidencias-home-comercial/celular-pagina-atual.webp) |

Nos panoramas anteriores, a abertura e o catálogo encaixado vieram de dois pontos da rolagem. Os panoramas atuais mostram a abertura em repouso e a vitrine no estado inicial, com Linha selecionado.

## Verificações

| Fluxo | O que foi observado |
| --- | --- |
| Abertura, montagem e toque | Oferta, rótulo da amostra e CTAs visíveis durante o desenho. “Rever montagem” repetiu a sequência e Esc a encerrou. O retângulo da composição coincidiu com o destino após 415 px de rolagem no desktop e 416 px por toque emulado no celular. |
| Pressão e movimento reduzido | Dois pontos opostos inclinaram as camadas juntas no desktop. A composição retornou ao repouso ao sair. Toque e movimento reduzido não ativaram pressão. Com a preferência reduzida, a composição apareceu pronta e os controles continuaram funcionando. |
| Foco e âncoras | Após recarregar no topo, o primeiro Tab mostrou “Pular para o conteúdo”. Enter focou a oferta com espaço para o contorno. No celular, Tab alcançou o Menu com foco visível, Enter abriu e Esc devolveu o foco ao acionador. “Conversar sobre um projeto” focou `#contato` e “Voltar ao início” voltou ao topo. As três escolhas preservaram painel e indicação de seleção com Voltar, Avançar e recarga. `#colecao` abriu a seleção de Vão. |
| Processo e dúvidas | Esboço mostrou o desenho da estrutura, Design mostrou a composição visual e Página pronta ativou “Ver programa”. O trecho da primeira aula abriu. As perguntas frequentes responderam a toque e teclado. |
| Briefing | As cinco opções trocaram a pergunta e o exemplo. A validação focou o campo que precisava de resposta. Ao retornar ao tipo anterior, a resposta desse tipo reapareceu. Revisar focou “Seu briefing” e editar retornou ao seletor com os valores preenchidos. “Descrever minha operação” selecionou sistema web sob consulta. A revisão e a edição geraram zero requisições. |
| Rotas, imagens e console | A home e `/demos/linha/`, `/demos/campo/` e `/demos/vao/` retornaram HTTP 200. As quatro fotos de Vão tiveram conteúdo distinto. Os testes não observaram erros de console, imagens quebradas, requisições externas nem rolagem horizontal a 1440 e 390 px. |
| Contraste observado | Título, texto e link de contato da hero mediram 5,94:1. “Explorar exemplos” e “Revisar briefing” mediram 9,82:1. A amostra de cores computadas nas telas testadas atingiu os limites de texto avaliados. |

O QA independente usou Chrome headless via Playwright porque o plugin Browser estava indisponível na sessão. Toque e preferência de movimento foram emulados. O coordenador conferiu também em 390 px, com JavaScript desabilitado, a troca para Campo, o programa da demonstração e do comparador e o orçamento da peça inicial de Vão. Tipos e build das quatro rotas passaram. A revisão de código foi aprovada. O canal comercial aguarda confirmação.
