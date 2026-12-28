# 003 Persistência local

Data: 28/12/2026. Estado: aceita.

## Decisão

- Zustand com `persist` sobre AsyncStorage para favoritos e tema. Dados remotos ficam só na memória do TanStack Query.
- Favoritos são uma lista de resumos, nunca um `Set`, validada item a item na leitura.
- O armazenamento não lança exceções: conteúdo corrompido vai para `<chave>.corrupted` e o app começa vazio.
- Cada chave tem `version`. Para mudar o formato, aumente a versão, converta em `migrate` e teste com o formato antigo.
- `allowBackup` é falso: os dados não saem do aparelho, como diz a tela Sobre.

## Consequências

Desinstalar o app apaga os favoritos. Sem conexão, só os favoritos já guardados estão garantidos depois de reiniciar.
