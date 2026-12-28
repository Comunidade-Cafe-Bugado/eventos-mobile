---
name: implement-feature
description: Implementa uma funcionalidade do app de eventos a partir de uma spec em docs/specs e verifica seus critérios de aceite.
---

**Entrada:** número ou caminho da spec. Se não existir, escreva-a antes, com as mesmas seções das atuais.

1. Leia a spec, `docs/architecture.md` e, se houver dados remotos, `docs/api.md`.
2. Rode `git status` e preserve alterações que não são suas.
3. Liste os critérios de aceite e implemente a menor parte funcional que os atende.
4. Trate carregando, erro com nova tentativa, vazio e dados antigos.
5. Escreva testes do comportamento, incluindo ao menos uma falha.
6. Rode `pnpm lint`, `pnpm typecheck`, `pnpm test:ci` e `pnpm format:check`. Corrija as falhas.
7. Atualize a spec se o comportamento mudou e registre evidências em `docs/progress.md`.

**Saída:** critérios atendidos, comandos com resultados e pendências.

**Limites:** não faça push, publicação ou build na nuvem. Não adicione dependência sem justificar.
