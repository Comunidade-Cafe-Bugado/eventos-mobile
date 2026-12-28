# Trabalho com IA

- [CLAUDE.md](../CLAUDE.md) tem as instruções. `AGENTS.md` aponta para ele, para não haver duas versões.
- `.claude/skills/`: `implement-feature`, `review-mobile`, `verify-api`, `test-mobile` e `release-android`.
- `.claude/agents/`: revisores de arquitetura, testes e interface. Só leem.
- `.claude/rules/`: regras carregadas ao abrir arquivos dos caminhos indicados.
- `.claude/settings.json`: libera só as verificações do projeto, bloqueia segredos e pede confirmação para enviar código ou gerar builds.

As verificações do projeto rodam nos hooks do Git (Husky), iguais para pessoas e agentes, e o CI é a conferência final. Não há hooks do Claude Code. A atribuição automática em commits e PRs está desligada em `settings.json`. Também não há servidores MCP. Se precisar de um, prefira o oficial do serviço, com acesso de leitura, configurado na sua máquina.

Para edições em paralelo, use um worktree por tarefa. Quem coordena integra as mudanças e roda todas as verificações.
