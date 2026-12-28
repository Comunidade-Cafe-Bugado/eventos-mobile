# Eventos Café Bugado Mobile

App Android (Expo SDK 58, React Native, TypeScript) da agenda da Comunidade Café Bugado. Interface e documentação em português do Brasil; código em inglês.

## Comandos

- `pnpm install`, `pnpm start`, `pnpm android` (exige Android SDK)
- Antes de concluir: `pnpm verificar` (formatação, lint, tipos e testes)
- Um teste: `pnpm test src/utils`
- Dependências nativas: `npx expo install <pacote>`; depois `npx expo-doctor`

## Arquitetura

`app/` só tem rotas. Telas e regras ficam em `src/features`, a API em `src/services/api`. Detalhes em [docs/architecture.md](docs/architecture.md) e [docs/api.md](docs/api.md).

## Convenções

- Data de evento é texto `YYYY-MM-DD` no dia de Brasília. Use `src/utils/eventDate.ts`, nunca `new Date(texto)`.
- Resposta da API passa por `schemas.ts`. Só `id` e `nome` são garantidos.
- Links externos só por `openExternalUrl`. Ícones só por `src/components/icons.ts`.
- Cores e espaços vêm de `src/theme/tokens.ts`.
- Toda tela com dados remotos trata carregando, erro com nova tentativa, vazio e dados antigos.
- Mudou o formato salvo no aparelho? Aumente `version` e escreva a migração.

## Commits e branches

- Conventional Commits em português do Brasil: `feat(favoritos): adiciona ordenação por data`.
- Nunca inclua `Co-Authored-By` nem outra atribuição a IA em commits ou PRs.
- Branch a partir da `develop`; PR para a `develop`. A `main` só recebe a `develop`.
- Só a `main` e a `develop` são permanentes. Depois do merge, apague a branch, inclusive a local.
- Não pule hooks com `--no-verify`. Fluxo completo em [CONTRIBUTING.md](CONTRIBUTING.md).

## Limites

- A API é pública e somente leitura. Não invente login, inscrição interna, push ou sincronização.
- Não faça push, publicação ou build na nuvem sem pedido explícito.
- `EXPO_PUBLIC_*` é público. Não leia nem versione `.env` ou chaves.
- Não declare build, teste ou integração validados sem executar.

## Para continuar o trabalho

Leia [docs/progress.md](docs/progress.md) e a spec em `docs/specs/`. Produto em [000](docs/specs/000-product.md), decisões em `docs/decisions/`, publicação em [docs/release-android.md](docs/release-android.md). Registre o resultado em `docs/progress.md`.
