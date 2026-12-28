# 001 Base e navegação

## Objetivo

Abrir o app no Android e chegar a qualquer tela sem erro.

## Escopo e exclusões

Inclui abas Início, Explorar e Favoritos, telas secundárias, tema, fontes e área segura. Não inclui notificações, login ou publicação para iOS.

## História de usuário

Como pessoa interessada em tecnologia, quero abrir o app e encontrar as seções principais sem aprender nada novo.

## Requisitos funcionais

- Três abas; evento, galeria, preferências e sobre abrem em pilha.
- O botão voltar do Android fecha filtros e foto antes de sair da tela.
- Rota desconhecida mostra um caminho para o início.
- Animações de navegação somem quando o aparelho pede redução de movimento.

## Estados e erros

- Fonte não carrega: segue com a do sistema.
- Erro de renderização: a tela oferece tentar de novo.

## Contratos e dependências

- Expo Router (`app/`), `src/theme`, `src/components`.
- Esquema de link `eventoscafebugado://`.

## Critérios de aceite

- O app abre no Android e as três abas respondem.
- `eventoscafebugado://eventos/<slug>` abre o detalhe.
- Textos atendem contraste WCAG AA nos dois temas.

## Testes

- `src/theme/__tests__/contrast.test.ts`
- `.maestro/navegacao.yaml`

## Pendências

- Abertura em aparelho ou emulador Android ainda não executada.
