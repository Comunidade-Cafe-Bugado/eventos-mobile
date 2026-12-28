# 003 Início

## Objetivo

Mostrar o que vem por aí assim que o app abre.

## Escopo e exclusões

Inclui destaques e os 10 próximos eventos. A lista completa fica em Explorar.

## História de usuário

Como pessoa da comunidade, quero ver logo os próximos eventos para decidir onde ir.

## Requisitos funcionais

- Destaques em carrossel, sem eventos encerrados.
- Próximos ordenados por data e horário.
- Cartão com imagem, data, horário, modalidade, cidade e até 3 categorias.
- Puxar a tela atualiza os dados.

## Estados e erros

- Carregando, erro com tentar novamente, vazio, dados antigos com aviso.
- Imagem ausente ou quebrada mostra um ícone.

## Contratos e dependências

- `GET /events/upcoming`, `/events/featured`, `/events/tags-map`.
- Destaques não trazem modalidade nem cidade; são completados pela lista de próximos.

## Critérios de aceite

- Destaques e próximos aparecem com dados reais.
- Falha e lista vazia têm mensagem e saída.

## Testes

- `src/features/events/__tests__/screens.test.tsx` (Início)

## Pendências

- Nenhuma.
