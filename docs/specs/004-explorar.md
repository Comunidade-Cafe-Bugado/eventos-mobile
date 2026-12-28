# 004 Explorar

## Objetivo

Encontrar eventos combinando busca e filtros.

## Escopo e exclusões

Inclui busca por nome e descrição, categoria, modalidade, cidade e datas. Não inclui eventos passados nem mapa.

## História de usuário

Como pessoa que mora em Recife, quero ver só os eventos presenciais daqui no mês que vem.

## Requisitos funcionais

- Busca sem diferenciar acentos ou maiúsculas, com espera de 250 ms.
- Filtros combinados com E; intervalo de datas inclui as duas pontas.
- Opções vêm só dos eventos carregados.
- O botão mostra quantos filtros estão ativos.

## Estados e erros

- Nada encontrado oferece limpar tudo.
- Sem categorias, o filtro avisa em vez de esconder eventos.

## Contratos e dependências

- `/events/upcoming` não filtra no servidor: o app baixa todas as páginas (`limit=500` e `offset`) e filtra no aparelho.
- `/tags`, `/events/tags-map`.

## Critérios de aceite

- Nenhuma página disponível é omitida.
- Busca e filtros podem ser combinados e limpos.

## Testes

- `src/features/events/__tests__/filters.test.ts`
- `src/services/api/__tests__/eventos.test.ts` (paginação)
- `.maestro/filtros.yaml`

## Pendências

- Se a agenda passar de alguns milhares de eventos, pedir filtros no servidor.
