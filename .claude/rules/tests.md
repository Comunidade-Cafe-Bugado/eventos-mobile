---
paths:
  - '**/__tests__/**'
  - 'src/test/**'
  - '.maestro/**'
---

- Teste o que a pessoa percebe. Busque por papel e nome acessível; `testID` é o último recurso.
- `render` e `fireEvent` são assíncronos: use `await`.
- HTTP só por `mockApi`. Dados só fictícios, por `eventDto` e `eventItem`.
- Use datas distantes ou passe a referência; não dependa do dia atual.
- Snapshot não conta como prova de comportamento.
