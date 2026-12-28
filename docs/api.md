# API pública de eventos

Base: `https://v3.api.eventoscafebugado.cafebugado.com.br`. Documentação em `/docs`, OpenAPI em `/docs-json`. Verificado com requisições reais em 28/12/2026.

## Endpoints usados

| Endpoint                             | Resposta observada                                | Parâmetros                   |
| ------------------------------------ | ------------------------------------------------- | ---------------------------- |
| `GET /events/upcoming`               | lista de eventos completos (176, cerca de 255 KB) | `limit` de 1 a 500, `offset` |
| `GET /events/featured`               | lista resumida dos últimos cadastrados            | `limit` de 1 a 10, padrão 3  |
| `GET /events/slug/{slugOrId}/detail` | `{ evento, tags }`; aceita slug ou id             |                              |
| `GET /events/{id}/recommended`       | lista resumida                                    | `limit`                      |
| `GET /tags`                          | lista de `{ id, nome, cor }`                      |                              |
| `GET /events/tags-map`               | objeto `idDoEvento: Tag[]` (1080 eventos, 257 KB) |                              |
| `GET /gallery/albums/public`         | álbuns com `fotos` embutidas                      |                              |

`GET /events/stats/public` responde `{ totalEventos }`, mas o app não o usa.

## Comportamento

- Paginação por `limit` e `offset`, sem total. O app avança até receber uma página incompleta.
- Parâmetro desconhecido, como `page`, responde 400.
- Erros: `{ statusCode, timestamp, path, message }`. Evento inexistente responde 404.
- `X-RateLimit-Limit: 60` e `Cache-Control: max-age=60`. O app considera os dados novos por 5 minutos.
- `data_evento` é texto `DD/MM/YYYY` e `horario` é `HH:MM`. `created_at` é ISO em UTC.
- `endereco`, `cidade` e `estado` vêm nulos em eventos online.

## Divergências

| Tema               | Origem                                                        | O que o app faz                                 |
| ------------------ | ------------------------------------------------------------- | ----------------------------------------------- |
| Filtros            | Só `/events/published` filtra, por cidade e modalidade        | Filtra no aparelho a lista completa de próximos |
| Listas resumidas   | Destaques e recomendações não têm modalidade, cidade nem link | Completa os destaques com a lista de próximos   |
| Obrigatoriedade    | OpenAPI exige quase todos os campos                           | Exige só `id` e `nome`; o resto pode faltar     |
| Datas              | OpenAPI descreve `data_evento` como texto livre               | Data impossível aparece como texto, sem agenda  |
| Uma ponta da data  | No portal, informar só "de" busca o dia exato                 | "De" e "até" são limites abertos                |
| Timeout            | O do portal não aborta a requisição                           | Aborta com `AbortController`                    |
| Nomes de tags      | Alguns têm espaços sobrando                                   | Remove os espaços                               |
| Álbum vazio        | Existe álbum sem nome e sem fotos                             | Não mostra                                      |
| Listas sem `limit` | O portal chama sem `limit` e recebe até 500                   | Informa `limit=500` e segue pelas páginas       |

Os testes usam fixtures locais e fictícias em `src/test/fixtures.ts`.
