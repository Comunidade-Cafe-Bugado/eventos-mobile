# 002 Cliente e contratos

## Objetivo

Consultar a API pública com falhas previsíveis.

## Escopo e exclusões

Inclui GET, timeout, cancelamento, validação e novas tentativas. Não inclui escrita nem autenticação: a API é somente leitura.

## História de usuário

Como pessoa usuária, quero uma mensagem clara quando algo falha, em vez de uma tela travada.

## Requisitos funcionais

- Timeout de 15 s aborta a requisição de verdade.
- Até 2 novas tentativas, após 1 s e 2 s, só para rede, timeout, 429 e 5xx.
- Item malformado é descartado; resposta inteira malformada vira erro.
- Somente `id` e `nome` são obrigatórios em um evento.

## Estados e erros

- `network`, `timeout`, `http` e `invalid-response`, cada um com texto próprio.

## Contratos e dependências

- Contratos em [api.md](../api.md).
- `src/services/api`, `src/providers/queryClient.ts`.

## Critérios de aceite

- Timeout e resposta inválida não travam a tela.
- Cancelamento não aparece como erro.

## Testes

- `src/services/api/__tests__/client.test.ts`
- `src/services/api/__tests__/eventos.test.ts`

## Pendências

- Nenhuma.
