# 004 Navegação

Data: 28/12/2026. Estado: aceita.

## Decisão

- Expo Router com três abas e uma pilha para telas secundárias.
- `app/` só reexporta telas de `src/features`.
- `/eventos/[slug]` repete o caminho do portal, o que facilita adotar App Links.
- Filtros e foto abrem em `Modal`, para o botão voltar fechá-los primeiro.

## Consequências

Hoje os links usam o esquema `eventoscafebugado://`. Links `https` dependem de `assetlinks.json` no domínio. Ver [release-android.md](../release-android.md).
