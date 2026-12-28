# Arquitetura

```text
app/ (rotas finas)
  └─ src/features/* (telas, consultas e regras de cada funcionalidade)
       ├─ src/components (interface reutilizável)
       ├─ src/services/api (HTTP, validação, mapeamento)
       ├─ src/services/storage.ts (AsyncStorage protegido)
       └─ src/utils (datas, URLs, texto)
```

## Fluxo dos dados

```text
API ─► client.ts ─► schemas.ts ─► TanStack Query ─► tela
       timeout,     DTO vira       cache, novas        │
       erros        EventItem      tentativas          ▼
                                       └─► favoritos (Zustand + AsyncStorage)
```

- `client.ts` faz GET com timeout e devolve `unknown`. `schemas.ts` valida e converte. Nenhuma tela conhece os nomes da API.
- As novas tentativas ficam em um só lugar, `src/providers/queryClient.ts`.
- `networkMode: 'always'` evita carregamento infinito sem internet: a consulta falha e a tela explica.
- Início, Explorar e Favoritos compartilham a consulta `['events', 'upcoming']`.

## Datas

A data do evento é uma data civil brasileira, guardada como `YYYY-MM-DD` em texto. "Hoje" é sempre o dia em `America/Sao_Paulo`. O app mostra data e horário de Brasília em qualquer fuso, com essa indicação no detalhe. Só a agenda converte para um instante, e o calendário do aparelho o exibe no fuso local.

## Tema

Cores semânticas em `src/theme/tokens.ts`, a partir da escala vivo-violeta do portal. Um teste garante contraste AA. Estilos que dependem do tema usam `useThemedStyles` com a função declarada fora do componente.

## Monitoramento

Sentry só liga com `EXPO_PUBLIC_SENTRY_DSN` e fora do desenvolvimento. Trilhas, usuário e requisição são removidos. O plugin de build do Sentry não é usado, então não há envio de source maps.
