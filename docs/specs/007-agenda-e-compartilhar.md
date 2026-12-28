# 007 Agenda e compartilhar

## Objetivo

Levar o evento para a agenda e para as conversas.

## Escopo e exclusões

Usa o formulário de calendário e a folha de compartilhamento do sistema. O app não lê nem grava calendários.

## História de usuário

Como pessoa organizada, quero pôr o evento na agenda sem redigitar nada.

## Requisitos funcionais

- Agenda preenchida com título, local, link e horário de Brasília.
- Duração padrão de 2 horas, como no portal, informada na tela.
- Sem horário, vira evento de dia inteiro.
- Compartilhar envia nome, data, local e URL do portal.

## Estados e erros

- Sem aplicativo de calendário: aviso.
- Cancelar não gera erro.
- O Android não informa se a pessoa salvou ou cancelou, então o app não afirma que salvou.

## Contratos e dependências

- `expo-calendar/legacy`, `createEventInCalendarAsync`, sem permissão. Ver [decisão 005](../decisions/005-agenda.md).
- `Share` do React Native.

## Critérios de aceite

- O fluxo nativo abre; cancelar volta ao app sem mensagem de erro.

## Testes

- `src/features/events/__tests__/calendar.test.ts`
- `src/features/events/__tests__/screens.test.tsx`

## Pendências

- Conferir em aparelho o formulário aberto e o cancelamento.
