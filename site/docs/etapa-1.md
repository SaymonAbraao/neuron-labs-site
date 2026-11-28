# Arquitetura e conteúdo

O visitante é um responsável por um negócio avaliando quem pode criar seu site. A primeira leitura responde o que a Neuron Labs entrega, como o trabalho pode aparecer na prática e como iniciar uma conversa.

## Percurso da página

| Seção | Pergunta do visitante | Conteúdo e ação |
| --- | --- | --- |
| Abertura | Vocês criam o que eu preciso? | Oferta de site sob medida. A direção visual determina a chamada final. “Conversar sobre meu site” conduz ao contato. |
| Serviços · `#servicos` | O que está incluído? | “Organizamos seus serviços, desenhamos as páginas e desenvolvemos o site para computador e celular.” Em segundo plano, “Precisa de um sistema web para a sua operação? Avaliamos sob consulta.” |
| Demonstração · `#demonstracao` | Como ficaria na prática? | “Por dentro de um catálogo de objetos.” Usar Vão, um estúdio fictício de mobiliário. Mostrar como o visitante reconhece a coleção e examina uma peça. Identificar como “Demonstração de site” junto da imagem. |
| Processo · `#processo` | Como vamos trabalhar juntos? | **Conversa inicial.** Definimos quem vai usar o site e o que precisa encontrar. **Conteúdo e desenho.** Você vê como as informações e as telas se encaixam. **Desenvolvimento e testes.** Construímos as páginas e testamos a navegação no computador e no celular. |
| Sobre · `#sobre` | Quem está por trás do trabalho? | “A Neuron Labs é um estúdio de criação de sites. Nosso trabalho começa pelas perguntas que seus clientes fazem e segue até o desenho e o código de cada página.” |
| Contato · `#contato` | Como começo? | “Vamos conversar sobre o seu site? Conte o que sua empresa faz e o que gostaria que seus clientes encontrassem ao chegar.” Confirmar o canal e o destino com Saymon antes de ativar o link final. |

O logo leva ao início. O menu dá acesso a Serviços, Demonstração e Processo. No celular, prever abertura por teclado, foco visível e retorno ao acionador ao fechar. Manter o conteúdo principal e o caminho para contato acessíveis com HTML nativo.

## Decisões técnicas

Uma rota estática `/`, em PT-BR. Astro pré-renderiza HTML, TypeScript estrito verifica componentes e CSS próprio cobre grade, cores e tipografia. A aquisição comercial acontece pela apresentação da oferta, uma demonstração e um contato direto. O escopo dispensa servidor de aplicação, autenticação e processamento de formulários.

Na etapa 3, compor a página em `site/src/pages/index.astro`, colocar o documento e os metadados em `src/layouts/Base.astro`, os estilos em `src/styles/` e as imagens em `src/assets/`. O favicon deriva do símbolo oficial. Propostas e guias ficam fora de `public/` e da saída de produção. Usar título e descrição próprios; canonical e URLs absolutas de compartilhamento dependem do domínio confirmado.

Referência de versões para a implementação: Astro 7.4.13, @astrojs/check 0.9.12 e TypeScript 6.0.3. O manifesto do Astro exige Node ≥22.23.4 e npm ≥9.6.5. O ambiente consultado tinha Node 26.13.1 e npm 11.20.0. Fixar dependências e lockfile na implementação, quando será possível comprovar o conjunto com instalação limpa, verificação de tipos e build. [Manifesto do Astro](https://registry.npmjs.org/astro/7.4.13) · [TypeScript no Astro](https://docs.astro.build/en/guides/typescript/)

## Identidade e referências

O guia Neuron Labs v1.0 define Deep Navy `#08112A`, Neuron Blue `#145EA8`, Signal Cyan `#00D1D1` e Soft Warm `#F8F2F2`. Usar Inter regular, semibold e bold. Manter a marca principal com pelo menos 120 px e área livre de um diâmetro de ponto do símbolo. Em área menor, usar o símbolo isolado. O diretório de origem contém logo e ícone em PNG, aplicação escura em JPG e guia de sete páginas em PDF.

A Ergon relaciona os serviços às entregas e facilita o caminho até exemplos. Para a Neuron, isso orienta a ligação entre oferta, demonstração e contato. A Duck apresenta exemplos junto de cada serviço e contextualiza as decisões no projeto Arca. A Neuron aplicará essa lógica a uma demonstração autoral e fictícia. [Ergon Studio](https://www.ergonstudio.com.br/) · [Duck Design Studio](https://www.duckstudio.design/) · [Projeto Arca](https://www.duckstudio.design/portfolio/arca)

## Aceite após a escolha

- Construir a página a partir da direção escolhida. Confirmar destino comercial e domínio quando aplicável.
- Rodar instalação limpa, checagem de tipos e build. Abrir a saída, verificar metadados, favicon, recursos, âncoras e destino do CTA.
- Comparar desktop de 1440 px e celular de 390 px com a proposta. Testar foco, teclado, contraste, movimento reduzido, transbordamento e console.
- Registrar desvios, corrigir e repetir os testes afetados. Entregar prévia local, evidências e commits. A publicação depende de autorização de Saymon.
