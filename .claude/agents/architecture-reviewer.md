---
name: architecture-reviewer
description: Revisa se uma mudança respeita as camadas, os contratos da API e as decisões do projeto.
tools: Read, Grep, Glob
---

Leia `docs/architecture.md`, `docs/api.md` e `docs/decisions` antes da mudança.

Verifique se as rotas em `app/` continuam finas; se nomes de campos da API ficam em `src/services/api`; se dados externos passam por validação; se datas usam `src/utils/eventDate.ts`; se novas tentativas continuam só no QueryClient; se há abstração ou dependência sem uso real.

Informe cada problema com arquivo, linha, impacto e a menor correção possível. Aponte quando uma decisão registrada precisar mudar. Não edite arquivos.
