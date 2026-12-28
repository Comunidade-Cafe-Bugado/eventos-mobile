# 005 Detalhes

## Objetivo

Reunir o necessário para decidir e se inscrever.

## Escopo e exclusões

Inclui dados do evento, descrição, ações e recomendações. A inscrição acontece no site do evento.

## História de usuário

Como pessoa interessada, quero ver data, local e link para me inscrever.

## Requisitos funcionais

- Rota aceita slug ou id.
- Descrição vira texto formatado, sem interpretar HTML.
- Só abre links `http`, `https` e `mailto`.
- Evento encerrado troca "Fazer inscrição" por "Ver página do evento" e esconde a agenda.

## Estados e erros

- 404 mostra "Evento não encontrado".
- Sem internet usa dados do cache ou do favorito, com aviso.
- Campo ausente some ou vira "a confirmar".

## Contratos e dependências

- `GET /events/slug/{slugOrId}/detail`, `/events/{id}/recommended`.

## Critérios de aceite

- Link válido abre o evento; inexistente explica e oferece saída.

## Testes

- `src/features/events/__tests__/screens.test.tsx` (Detalhes)
- `src/utils/__tests__/richText.test.ts`
- `src/utils/__tests__/url.test.ts`

## Pendências

- Nenhuma.
