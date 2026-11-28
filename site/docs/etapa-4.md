# Etapa 4 · Verificação da página institucional

A página respondeu com HTML completo e funcionou do topo ao rodapé em 1440 × 900 e 390 × 844. O CTA “Conversar sobre meu site” levou à seção de contato, onde o visitante pode editar e baixar um rascunho local. [Prévia no Mac](http://127.0.0.1:4187/) · [Implementação verificada](https://github.com/SaymonAbraao/neuron-labs-site/commit/8827b7446f97b1b223a256106734b59dfe93dd7e)

## Página e evidências

- Página inteira em [desktop, 1440 px](evidencias-institucional/pagina-desktop.webp) e [celular, 390 px](evidencias-institucional/pagina-celular.webp). Cada imagem combina capturas da abertura em repouso e do catálogo encaixado durante a rolagem.
- Capturas da [abertura no desktop](evidencias-institucional/abertura-desktop.webp), da [demonstração no celular](evidencias-institucional/demonstracao-celular.webp) e do [contato no celular](evidencias-institucional/contato-celular.webp).
- [Percurso em vídeo](evidencias-institucional/percurso-celular.mp4) · 15,9 s a 390 × 844. Mostra a montagem, o encaixe por rolagem de toque, o detalhe do banco e o percurso por Serviços, Processo, Sobre e Contato até o rodapé. O vídeo integra a documentação.

## Fidelidade e ajustes

As duas larguras foram comparadas com o estudo aprovado no commit `91c5abc`. Permaneceram a composição central em desenho, a entrada em camadas, a oferta depois do deslocamento e o encaixe da mesma peça ao rolar. No desktop, os mesmos pontos produziram a mesma inclinação medida no estudo. Na página institucional, o cabeçalho dá acesso às seções novas, a demonstração segue para Serviços e o CTA abre a seção de contato. O rascunho passou do diálogo do protótipo para a própria seção. [Estudo aprovado](etapa-2-movimento.md)

## Verificações

| Fluxo | Resultado observado |
| --- | --- |
| Carregamento e identidade | HTTP 200 e título “Neuron Labs · Sites sob medida para empresas”. HTML em PT-BR, um título principal, descrição, favicon, metadados Open Graph e `noindex` da prévia. Inter e imagens carregaram. |
| Desktop | A oferta apareceu após a montagem. Ao mover o mouse entre pontos opostos, o conjunto inclinou de −1,90° e −1,36° para +1,89° e +1,16°. As transformações individuais das placas ficaram iguais e o conjunto voltou ao repouso ao sair. |
| Celular e catálogo | A composição se deslocou na vertical. O gesto emulado encaixou o catálogo e chegou ao rodapé. A caixa da peça coincidiu com o destino nos dois tamanhos. “Ver detalhe” ampliou para 2,25× e atualizou o texto alternativo da imagem e o estado do botão. “Peça inteira” restaurou a seleção. |
| Links e CTA | Todos os links internos encontraram seus destinos. A navegação para a demonstração, Serviços, Processo, Sobre e Contato, o CTA da abertura, o atalho “Meu projeto” e o retorno ao início funcionaram. O CTA focou `#contato` nas duas larguras e o próximo Tab alcançou o rascunho com contorno visível. |
| Teclado e menu móvel | O primeiro Tab encerrou a introdução e mostrou o link de salto. Enter levou ao título com foco visível. Tab alcançou o menu, Enter abriu e Esc fechou devolvendo foco ao acionador. Selecionar pelo toque fechou o menu e moveu o foco para a seção escolhida. |
| Rascunho | O botão vazio mostrou uma mensagem de status e focou o campo. Com texto em português, o download gerou `meu-projeto-de-site.txt` e preservou os acentos. A verificação do coordenador a 390 px também exercitou a navegação e a opção de cópia manual com JavaScript desligado. |
| Contraste | Na abertura, o texto sobre azul mediu 5,94:1 e o CTA, 9,82:1. No contato, o título e o rótulo do campo mediram 16,88:1. A verificação usou as cores computadas dos textos e controles observados. |
| Movimento reduzido | A abertura apareceu pronta nas duas larguras, sem animações ativas. Contato, âncoras e enquadramentos permaneceram utilizáveis. A pressão ficou inativa em toque e com redução de movimento. |
| Responsividade | Sem transbordamento horizontal em 320, 390, 760, 768, 1024 e 1440 px. O menu compacto apareceu a 760 px e o menu em linha a 768 px. |
| Console e build | Nenhum erro de página, aviso de console, falha de recurso ou tarefa de mais de 50 ms foi observado na rodada isolada. `npm run check` e `npm run build` passaram na verificação da implementação. |

A revisão independente usou Chrome headless via Playwright porque o plugin Browser estava indisponível na sessão de QA. Toque e preferência de movimento foram emulados. A verificação cobre a prévia local e não mede desempenho em aparelho físico. O canal comercial aguarda confirmação.
