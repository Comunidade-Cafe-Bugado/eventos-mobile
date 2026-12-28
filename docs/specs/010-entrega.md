# 010 Entrega

## Objetivo

Permitir que outra pessoa rode, verifique e gere o app.

## Escopo e exclusões

Inclui CI, perfis de build e checklist da loja. Não inclui publicar, criar contas ou chaves.

## História de usuário

Como pessoa voluntária, quero clonar o projeto e colaborar no mesmo dia.

## Requisitos funcionais

- CI com formatação, lint, tipos e testes, sem segredos.
- Commits em português no padrão Conventional Commits, conferidos no commit e no PR.
- Merge na `main` cria versão, APK de teste e release no GitHub.
- Workflow manual gera APK e roda o Maestro.
- `eas.json` com development, preview e production.

## Estados e erros

- Sem Android SDK local, usar EAS ou o workflow manual.

## Contratos e dependências

- [release-android.md](../release-android.md).

## Critérios de aceite

- Verificações passam em máquina limpa.
- Build Android documentado com resultado real.

## Testes

- `.github/workflows/ci.yml`
- `.github/workflows/android.yml`

## Pendências

- Workflows e build nativo ainda não executados.
