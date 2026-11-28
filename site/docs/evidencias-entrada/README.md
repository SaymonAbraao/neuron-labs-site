# Abertura e navegação da Neuron Labs

A revisão de `926cd86` concentra a montagem na entrada. Estes quadros registram a implementação `4033412` servida pelo Mac. [Prévia da home](http://127.0.0.1:4188/) · [Clipe da entrada e da navegação no celular, 14 s](entrada-celular.mp4)

| Momento | Desktop · 1440 × 900 | Celular · 390 × 844 |
| --- | --- | --- |
| Esboço central | [Traços](desktop-esboco.webp) | [Traços](celular-esboco.webp) |
| Escolha de cor pelo cursor cenográfico | [Paleta](desktop-clique.webp) | [Paleta](celular-clique.webp) |
| Preenchimento em andamento | [Cor](desktop-cor.webp) | [Cor](celular-cor.webp) |
| Tipografia, linhas e foto em montagem | [Página](desktop-pagina.webp) | [Página](celular-pagina.webp) |
| Oferta e três placas em repouso | [Composição lateral](desktop-repouso.webp) | [Composição vertical](celular-repouso.webp) |
| Navegação sobre seção clara | [Soluções](desktop-nav-clara.webp) | [Soluções](celular-nav-clara.webp) |
| Navegação sobre seção escura | [Campo](desktop-nav-escura.webp) | [Campo](celular-nav-escura.webp) |

Os quadros intermediários usam os mesmos instantes da animação CSS nos dois tamanhos. O clipe registra a página em movimento no Chrome.

## Validação

- O QA observou o traço aos 0,55 s, o cursor aos 2,37 s, a cor em progresso aos 3,14 s e a revelação da foto entre 4,11 e 4,91 s. Aos 6,12 s, a oferta e as placas estavam em repouso.
- A rolagem interrompeu a entrada sem mudar o destino do gesto. Pular, rever e Esc funcionaram. A pressão do mouse inclinou as placas juntas e voltou ao repouso ao sair.
- O primeiro Tab alcançou o salto para o conteúdo. No menu móvel, Enter abriu, Tab alcançou Soluções e Esc devolveu o foco ao acionador. Âncoras ficaram abaixo da barra e as três demos abriram e retornaram à vitrine.
- Com movimento reduzido, JavaScript desligado ou uma âncora na URL, a página abriu diretamente no estado final. Sem JavaScript, o menu nativo permaneceu utilizável.
- As capturas de 390 px revelaram uma sobreposição inicial com o título. Após o ajuste, a direção visual mediu ao menos 14 px de folga entre as placas e os limites da amostra em 320, 390, 760, 768 e 1440 px.
- O build gerou quatro páginas. A checagem de tipos terminou sem diagnósticos. O QA independente não encontrou erros de console nem rolagem lateral. Os testes de toque usaram emulação do Chrome.
