---
name: verify-api
description: Compara a API pública de eventos com docs/api.md, os schemas e as fixtures. Use quando dados sumirem ou o contrato puder ter mudado.
---

**Entrada:** endpoint específico ou todos os de `docs/api.md`.

1. Baixe `/docs-json` e compare parâmetros e campos com `docs/api.md`.
2. Faça um GET por endpoint. O limite é de 60 chamadas por minuto.
3. Confira formatos de data e hora, nulos, paginação e a resposta 404 de um evento inexistente.
4. Compare com `src/services/api/schemas.ts` e `src/test/fixtures.ts`.
5. Se algo mudou, ajuste schema, fixture e teste juntos. Rode `pnpm test src/services/api`.
6. Atualize a data e as divergências em `docs/api.md`.

**Saída:** tabela de endpoint, situação e diferença.

**Limites:** só GET. Se a API estiver fora do ar, registre a pendência; não declare validação com fixtures. Não copie dados pessoais para as fixtures.
