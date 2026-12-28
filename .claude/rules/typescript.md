---
paths:
  - '**/*.{ts,tsx}'
---

- Sem `any` e sem `!`. Dado externo começa como `unknown` e passa por Zod.
- Ausência é `null` nos modelos de domínio.
- Datas de evento são `CivilDate`; compare como texto.
- Comentário só para explicar um motivo que o código não mostra.
- Não ignore erro: trate, mostre à pessoa ou use `reportError`.
