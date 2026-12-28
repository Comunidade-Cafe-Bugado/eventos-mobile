# 009 Preferências

## Objetivo

Escolher o tema e conhecer a comunidade.

## Escopo e exclusões

Inclui tema claro, escuro ou igual ao aparelho, e a tela Sobre.

## História de usuário

Como pessoa sensível à luz, quero o tema escuro sempre.

## Requisitos funcionais

- A escolha vale na hora e continua após reiniciar.
- O padrão segue o aparelho.
- A tela Sobre abre a [política de privacidade](../../PRIVACIDADE.md) no navegador.

## Estados e erros

- Valor desconhecido salvo é ignorado.

## Contratos e dependências

- AsyncStorage, chave `preferences`, versão 1.

## Critérios de aceite

- O tema persiste e acompanha o sistema quando configurado assim.

## Testes

- `src/features/preferences/__tests__/PreferencesScreen.test.tsx`
- `src/features/preferences/__tests__/AboutScreen.test.tsx`

## Pendências

- Nenhuma.
