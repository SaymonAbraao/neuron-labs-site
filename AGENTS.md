# Neuron Labs

Trabalhe nesta pasta. Preserve os originais em `Logo:identidade-visual/`. A pasta `site/` reúne a página institucional em Astro, documentação e os estudos de design. A marca Neuron Labs e o guia local v1.0 orientam a identidade.

## Engenharia

- Apresente um plano curto antes de editar vários arquivos. O coordenador integra o trabalho, com um responsável por arquivo. Acione o revisor-seguranca antes de concluir entregas grandes.
- Preserve rotas e colunas existentes do Supabase, em especial da zyon-crm-api, por causa das integrações com n8n. Eventuais extensões devem ser aditivas. O escopo atual é um site estático.
- Mantenha credenciais fora do frontend e do Git. Versione somente o necessário para o site e sua documentação. Confira a lista de arquivos e o SHA remoto a cada etapa. Use apenas o repositório privado SaymonAbraao/neuron-labs-site. Deploy exige autorização específica.

## Fluxo

1. Arquitetura e UX trabalham em paralelo. O coordenador fecha estrutura, oferta e texto.
2. Carregue a skill local frontend-app-builder antes da direção visual. Mantenha o estudo de 91c5abc separado da página institucional. Na home, o esboço central recebe a cor escolhida pelo cursor cenográfico e depois as letras, as linhas e a foto. As placas se separam e revelam a oferta. Preserve a inclinação rígida ao mouse e a rolagem natural, que pode encerrar a entrada.
3. Após a escolha, use a direção aprovada, imagens originais da marca e tipografia Inter. Confirme o destino do contato antes de ativar o CTA. Identifique toda demonstração fictícia junto da peça.
4. Na implementação, um revisor independente lê o diff e QA usa frontend-testing-debugging para verificar tipos, build, console, links, teclado/foco, contraste, movimento reduzido e as telas a 390 e 1440 px. Registre o que foi observado e as correções.

## Ferramentas locais

As duas skills ficam em `.agents/skills/`, instaladas pelo helper oficial do Codex a partir da revisão `981b02c0c44058b595f3b4180002c3ae3c806d40` de openai/plugins, em `plugins/build-web-apps/skills/`. O catálogo Codex `skills/list` com recarga confirmou as duas como habilitadas no escopo do repositório. As configurações locais dos cinco papéis ficam em `.codex/agents/`. Neste Mac, consulte também o revisor-seguranca disponível na sessão. Os diretórios de configuração local ficam fora do Git.

A abertura apresenta sites sob medida para negócios. Sistemas web entram sob consulta. SaaS, assinaturas, pagamentos e login estão fora do escopo.
