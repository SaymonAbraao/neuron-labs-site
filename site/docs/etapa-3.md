# Página institucional

A entrada é `/`. O Astro gera a página estática em PT-BR. A abertura usa a montagem Vão aprovada em `91c5abc`. O estudo original permanece em `estudos/montagem/`. A página importa somente a marca, o ícone, a foto e a fonte necessários.

A demonstração fica imediatamente abaixo da abertura para receber as camadas na rolagem. Em seguida vêm serviços, processo, sobre o estúdio e contato. O menu leva a cada seção. “Conversar sobre meu site” chega a `#contato`. O briefing aceita um rascunho e baixa um TXT no aparelho. O canal comercial e o domínio institucional aguardam confirmação de Saymon. A prévia usa `noindex` e dispensa URL canônica até haver um domínio aprovado.

## Rodar no Mac

Na pasta `site/`, com Node ≥22.23.4 e npm ≥9.6.5:

```sh
npm ci
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4187
```

A [página completa](http://127.0.0.1:4187/) e o [estudo aprovado](http://127.0.0.1:4186/montagem/) têm entradas separadas. A pasta `dist/` contém a rota final, os recursos compilados e a licença da fonte Inter.
