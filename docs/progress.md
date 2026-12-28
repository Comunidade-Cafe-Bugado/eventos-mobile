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
| 007 Agenda e compartilhar | Implementada, falta Android | Só testes com módulo simulado                                  |
| 008 Galeria               | Implementada, falta Android | Testes de tela; álbum real na prévia                           |
| 009 Preferências          | Implementada, falta Android | Testes de tela e reinício simulado                             |
| 010 Entrega               | Parcial                     | Verificações locais; CI e build nativo não executados          |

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

## Não executado

- **Build nativo e abertura no Android:** a máquina não tem Android SDK, emulador nem aparelho. Reproduza com `pnpm android`, EAS ou o workflow `Android`.
- **Maestro:** depende do item anterior. Os arquivos `.maestro/*.yaml` só tiveram a sintaxe YAML conferida.
- **GitHub Actions:** o repositório remoto ainda não existe.
- **TalkBack e fonte ampliada:** precisam de aparelho ou emulador.

## Padronização e CI/CD

Husky, lint-staged e Commitlint testados com commits reais em uma cópia do projeto: mensagens fora do padrão, em inglês ou com coautoria são recusadas, e erro de lint bloqueia o commit. O cálculo de versão tem testes. Os workflows só tiveram a sintaxe YAML conferida, porque dependem do repositório no GitHub.

## Riscos

- `pnpm audit` aponta falhas em `domutils` e `css-what` (via `react-native-svg`), `glob` (via Sentry) e `minimatch` (via Expo). As correções são versões maiores, incompatíveis. As duas primeiras afetam SVG com CSS, que o app não usa; as outras são de ferramentas de build. Reveja a cada atualização do SDK.
- `expo-calendar/legacy` pode sair em um SDK futuro. Ver [decisão 005](decisions/005-agenda.md).
- Início e Explorar baixam cerca de 510 KB de JSON sem compressão (próximos e mapa de tags). Filtros no servidor reduziriam isso.

## Próxima ação

1. Gerar e abrir o app no Android e rodar `maestro test .maestro`.
2. Conferir em aparelho: agenda, compartilhamento, botão voltar, TalkBack e fonte ampliada.
3. Decidir com a comunidade o identificador e o ícone definitivos.
