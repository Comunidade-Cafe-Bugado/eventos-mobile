# 006 Padronização e entrega

Data: 28/12/2026. Estado: aceita.

## Contexto

Várias pessoas voluntárias vão contribuir. O portal já usa Husky, lint-staged, Commitlint e o fluxo `feat/* → develop → main`.

## Decisão

- Mesmas ferramentas e fluxo do portal, com duas regras a mais: descrição em português e sem `Co-Authored-By`.
- Hooks rápidos: arquivos alterados no commit e tipos no push. Testes, bundle e auditoria ficam no CI.
- A versão vem dos commits desde a última tag. Ela é passada ao build por variável, sem commit de versão na `main`.
- A release só roda depois que o CI da `main` passa.
- A release publica só um APK de teste no GitHub. A Google Play continua manual.
- `lint-staged` 16, porque a versão 17 exige um Node mais novo que o mínimo do projeto.

## Consequências

- O título do PR importa: no squash, ele vira o commit que define a versão.
- A regra de idioma reconhece só começos comuns em inglês; a revisão cobre o resto.
- O Dependabot fica fora da regra de mensagens e não atualiza pacotes ligados ao Expo.
