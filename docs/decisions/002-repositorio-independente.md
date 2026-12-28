# 002 Repositório independente

Data: 28/12/2026. Estado: aceita.

## Contexto

O portal é Next.js com MUI. O app tem outro runtime, outro ciclo de entrega e outra loja.

## Decisão

Repositório próprio. Regras do portal foram adaptadas e testadas aqui, sem pacote compartilhado. Referência: `develop` no commit `3dd1b4f24ba9cf656913fdabe88ac86b8668b77e`.

## Consequências

Mudanças de contrato precisam ser conferidas nos dois lados. As diferenças conhecidas estão em [api.md](../api.md).

O logotipo e o mascote vêm de `public/logo.png` do portal (licença MIT). O ícone do app é um recorte da cabeça do mascote e deve ser aprovado pela comunidade antes da publicação.
