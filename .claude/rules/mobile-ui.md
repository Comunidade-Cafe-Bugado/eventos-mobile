---
paths:
  - 'app/**/*.tsx'
  - 'src/components/**/*.tsx'
  - 'src/features/**/*.tsx'
---

- Cores e medidas vêm de `src/theme/tokens.ts`. Cor nova entra no teste de contraste.
- Todo controle tem nome acessível, papel e no mínimo 48 dp.
- Não limite a escala de fonte nem fixe altura de texto.
- `Modal` sempre com `onRequestClose`.
- Não aninhe elementos tocáveis; o leitor de tela perde o interno.
- Botões dizem a ação. Erros dizem o que houve e o que fazer.
- Nada de `window`, `document` ou `localStorage`.
