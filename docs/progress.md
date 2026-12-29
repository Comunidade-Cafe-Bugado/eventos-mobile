# Andamento

Atualizado em 28/12/2026.

## Situação das specs

| Spec                      | Estado                      | Evidência                                                      |
| ------------------------- | --------------------------- | -------------------------------------------------------------- |
| 001 Base e navegação      | Implementada, falta Android | Prévia web, bundle Android, teste de contraste                 |
| 002 Cliente e contratos   | Concluída                   | Testes de cliente e mapeamento; chamadas reais aos endpoints   |
| 003 Início                | Implementada, falta Android | Testes de tela; prévia com dados reais e sem servidor          |
| 004 Explorar              | Implementada, falta Android | Testes de filtro e paginação; 176 eventos reais na prévia      |
| 005 Detalhes              | Implementada, falta Android | Testes de tela; evento real e inexistente na prévia            |
| 006 Favoritos             | Implementada, falta Android | Testes de armazenamento; recarga e falta de servidor na prévia |
| 007 Agenda e compartilhar | Concluída                   | Testes com módulo simulado; funcionou em aparelho real         |
| 008 Galeria               | Implementada, falta Android | Testes de tela; álbum real na prévia                           |
| 009 Preferências          | Implementada, falta Android | Testes de tela e reinício simulado                             |
| 010 Entrega               | Parcial                     | Releases no GitHub; teste fechado em revisão na Google Play    |

## Verificações de 28/12/2026 (Windows 11, Node 22.23)

| Comando                                                | Resultado                                                                            |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `pnpm lint`                                            | Sem erros                                                                            |
| `pnpm typecheck`                                       | Sem erros                                                                            |
| `pnpm test:ci`                                         | 13 suítes, 124 testes, 85% das linhas                                                |
| `pnpm format:check`                                    | Sem diferenças                                                                       |
| `npx expo-doctor`                                      | 20 de 20                                                                             |
| `npx expo export --platform android`                   | Bundle Hermes de 5,8 MB                                                              |
| `npx expo prebuild --platform android` (cópia externa) | Projeto gerado; no manifesto do app, só `INTERNET`; bibliotecas somam estado de rede |

A prévia web foi feita em uma cópia temporária, com a API real por um proxy local. Ela confere telas e fluxos, mas não substitui o Android.

## Android no GitHub Actions (28/12/2026)

[Execução aprovada](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/actions/runs/52225510565) do workflow `Android`, em emulador API 34 com tela de 320 x 640:

- APK de release compilado em cerca de 25 minutos.
- 3 de 3 fluxos do Maestro: navegação e detalhes, busca e filtros, favorito depois de reiniciar.

Nas specs acima, "falta Android" passa a significar conferência em aparelho real.

## Releases e Google Play (28/12/2026)

- Releases [0.1.0](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/releases/tag/v0.1.0) e [0.2.0](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/releases/tag/v0.2.0) publicadas no GitHub pelo workflow `Release`, com APK de teste.
- AAB 0.2.0 (`versionCode` 2) gerado no EAS, na conta `cafebugado`, que também guarda a chave de envio.
- Teste interno: o app foi instalado pela Play Store em um aparelho real.
- Teste fechado (faixa Alpha, só Brasil): enviado para a revisão do Google, ainda sem resposta. O app não está público.

## Teste em aparelho real (28/12/2026)

Versão 0.2.0 instalada pela Play Store. Funcionaram: pôr na agenda, compartilhar e abrir a política de privacidade pela tela Sobre.

### Opiniões dos testadores

| Aparelho       | Problemas | Encontrar um evento          | Sugestão                           |
| -------------- | --------- | ---------------------------- | ---------------------------------- |
| Samsung S24 FE | Nenhum    | Fácil, ainda mais com filtro | Aviso quando entrar um evento novo |

O aviso de evento novo está fora do escopo atual, que não prevê push. Avaliar com a comunidade depois do lançamento.

## Não executado

- **Aparelho real:** botão voltar, TalkBack e fonte ampliada.

## Padronização e CI/CD

Husky, lint-staged e Commitlint testados com commits reais. Os workflows `CI`, `CodeQL`, `Pull request` e `Android` passam no GitHub.

## Riscos

- As vulnerabilidades indiretas foram corrigidas com `overrides` em `pnpm-workspace.yaml`, que forçam versões maiores que as pedidas pelos pacotes de origem. Reveja a cada atualização do SDK e remova as que não forem mais necessárias.
- `react-native-reanimated`, `react-native-worklets` e `react-native-gesture-handler` são dependências indiretas fixadas no `package.json`. Sem isso, o pnpm instala versões que não compilam com o SDK 58. Atualize só com `npx expo install`.
- `expo-calendar/legacy` pode sair em um SDK futuro. Ver [decisão 005](decisions/005-agenda.md).
- Início e Explorar baixam cerca de 510 KB de JSON sem compressão (próximos e mapa de tags). Filtros no servidor reduziriam isso.

## Próxima ação

1. Conferir em aparelho real: botão voltar, TalkBack e fonte ampliada.
2. Reunir de 15 a 20 testadores com Android e conta Google.
3. Depois da aprovação do Google, enviar o convite do teste fechado e manter pelo menos 12 pessoas nele por 14 dias seguidos.
4. Anotar as opiniões dos testadores e pedir o acesso à produção.
