# 005 Agenda pelo formulário do sistema

Data: 28/12/2026. Estado: aceita.

## Contexto

A API nova do `expo-calendar` (`addEventWithForm`) exige obter um calendário, o que pede permissão de leitura. A função `createEventInCalendarAsync`, em `expo-calendar/legacy`, abre o formulário do Android por Intent, sem permissão.

## Decisão

Usar `createEventInCalendarAsync` de `expo-calendar/legacy` e bloquear `READ_CALENDAR` e `WRITE_CALENDAR` no manifesto.

## Consequências

- O Android sempre responde `done`; não sabemos se a pessoa salvou, e o app não afirma isso.
- O módulo é legado. Ao atualizar o SDK, confira se ele continua disponível; a alternativa é `expo-intent-launcher`.
