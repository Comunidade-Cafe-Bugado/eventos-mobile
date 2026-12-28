# 008 Galeria

## Objetivo

Rever as fotos dos encontros.

## Escopo e exclusões

Inclui lista de álbuns, grade e foto em tela cheia. Não inclui envio nem download.

## História de usuário

Como participante, quero rever as fotos do último encontro.

## Requisitos funcionais

- Álbuns sem fotos não aparecem.
- Fotos seguem o campo `ordem`.
- Cada foto tem descrição para leitor de tela.
- Anterior e Próxima são botões, sem depender de gesto.

## Estados e erros

- Carregando, erro, vazio e álbum inexistente.

## Contratos e dependências

- `GET /gallery/albums/public`, que devolve álbuns já com as fotos.

## Critérios de aceite

- Abrir um álbum e percorrer as fotos.

## Testes

- `src/features/gallery/__tests__/gallery.test.tsx`

## Pendências

- Nenhuma.
