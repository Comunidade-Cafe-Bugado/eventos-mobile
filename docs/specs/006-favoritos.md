# 006 Favoritos

## Objetivo

Guardar eventos no aparelho e consultá-los sem internet.

## Escopo e exclusões

Inclui adicionar, remover e atualizar. Não inclui sincronização entre aparelhos nem cópia de segurança.

## História de usuário

Como pessoa que decide depois, quero guardar eventos e revê-los no metrô, sem sinal.

## Requisitos funcionais

- Botão em todos os cartões e no detalhe.
- Guarda um resumo do evento, sem a descrição.
- Dados novos da API atualizam o que está guardado.
- Encerrados ficam no fim da lista.

## Estados e erros

- Antes da leitura do aparelho, o botão fica desabilitado.
- Conteúdo corrompido: começa vazio e guarda cópia em `favourites.corrupted`.
- Falha de gravação aparece na tela.

## Contratos e dependências

- AsyncStorage, chave `favourites`, versão 1. Ver [decisão 003](../decisions/003-persistencia.md).

## Critérios de aceite

- Favoritos voltam depois de reiniciar.
- A aba funciona sem conexão.

## Testes

- `src/features/favourites/__tests__/store.test.ts`
- `.maestro/favoritos.yaml`

## Pendências

- Nenhuma.
