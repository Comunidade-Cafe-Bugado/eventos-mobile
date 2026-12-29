# Eventos Café Bugado Mobile

[![CI](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/actions/workflows/ci.yml)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue.svg)](LICENSE)

Aplicativo Android da agenda de eventos de tecnologia da [Comunidade Café Bugado](https://cafebugado.com.br). Os dados vêm da mesma API pública do [portal](https://eventos.cafebugado.com.br).

## Funcionalidades

- Destaques e próximos eventos
- Busca e filtros por categoria, modalidade, cidade e data
- Favoritos no aparelho, disponíveis sem internet
- Agenda, compartilhamento e galeria de fotos
- Temas claro e escuro

## Instalar

O aplicativo está em teste e ainda não está aberto ao público na Google Play. Para experimentar, baixe o APK da [última versão](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/releases/latest) no celular Android.

O APK e a versão da Google Play têm assinaturas diferentes. Para trocar um pelo outro, desinstale o primeiro; os favoritos salvos nele se perdem.

## Tecnologias

Expo, React Native, TypeScript, Expo Router, TanStack Query, Zustand, Zod, Jest e Maestro.

Os dados vêm de uma [API pública, somente leitura](https://v3.api.eventoscafebugado.cafebugado.com.br/docs).

## Como rodar

Você precisa de:

- [Node.js](https://nodejs.org/) 22.22.1 ou superior
- [pnpm](https://pnpm.io/installation) 12
- [JDK 17 e Android SDK](https://docs.expo.dev/get-started/set-up-your-environment/?platform=android&device=simulated&mode=development-build&buildEnv=local), com `ANDROID_HOME` configurado
- um emulador aberto ou um aparelho com depuração USB

```bash
git clone https://github.com/Comunidade-Cafe-Bugado/eventos-mobile.git
cd eventos-mobile
pnpm install
pnpm android
```

O primeiro `pnpm android` compila e instala o app, o que pode demorar. Depois, `pnpm start` basta enquanto você não mudar dependências nativas ou `app.config.ts`.

### Sem Android SDK

Instale o [Expo Go](https://expo.dev/go) para o SDK 58 no celular, conecte-o à mesma rede Wi-Fi do computador e rode:

```bash
pnpm start --go
```

Leia o QR code com o Expo Go. É o caminho mais rápido para ver o app, mas ícone, tela de abertura, permissões e o esquema de link próprio só podem ser conferidos em um build do app.

Para ter o build sem instalar o SDK, gere um APK de desenvolvimento na nuvem com `npx eas-cli@latest build --platform android --profile development` (exige conta Expo), instale-o e rode `pnpm start`.

## Variáveis

Todas são opcionais. Para mudar alguma, copie `.env.example` para `.env`. O que começa com `EXPO_PUBLIC_` fica visível no app: não coloque segredos.

## Scripts

| Comando             | O que faz                                |
| ------------------- | ---------------------------------------- |
| `pnpm start`        | Inicia o servidor de desenvolvimento     |
| `pnpm android`      | Compila, instala e abre no Android       |
| `pnpm lint`         | Verifica o código                        |
| `pnpm typecheck`    | Verifica os tipos                        |
| `pnpm test`         | Roda os testes                           |
| `pnpm test:ci`      | Roda os testes com cobertura, como no CI |
| `pnpm format`       | Formata os arquivos                      |
| `pnpm format:check` | Confere a formatação                     |
| `pnpm verificar`    | Roda formatação, lint, tipos e testes    |

## Testes no aparelho

Com o app instalado e o [Maestro](https://docs.maestro.dev/) configurado:

```bash
maestro test .maestro
```

Os fluxos usam a API real, então precisam de internet.

## Gerar uma versão de teste

```bash
npx eas-cli@latest build --platform android --profile preview
```

Alternativas sem EAS e o caminho até a Google Play estão em [docs/release-android.md](docs/release-android.md).

## Problemas comuns

- **`SDK location not found`**: configure `ANDROID_HOME` e abra um terminal novo.
- **`Cannot find native module`**: o app instalado está antigo. Rode `pnpm android` ou, no Expo Go, confira se ele é do SDK 58.
- **Mudança que não aparece**: `pnpm start --clear`.
- **Versões incompatíveis**: `npx expo install --fix` e `npx expo-doctor`.
- **Aparelho não conecta ao Metro**: rode `adb reverse tcp:8081 tcp:8081`.

## Documentação

A [wiki](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/wiki) tem o guia do aplicativo, o ambiente, o processo de publicação e as limitações conhecidas. Junto do código ficam [arquitetura](docs/architecture.md), [API](docs/api.md), [specs](docs/specs/000-product.md), [andamento](docs/progress.md) e [trabalho com IA](docs/ai-workflow.md).

## Privacidade

O aplicativo não pede cadastro, não tem anúncios e não rastreia o uso. Leia a [política de privacidade](PRIVACIDADE.md).

## Contribuição

Para participar, chame um dos [líderes do projeto](https://github.com/Comunidade-Cafe-Bugado/.github/blob/main/CONTRIBUTING.md#líderes). Depois, crie sua branch a partir da `develop` e abra o pull request para ela. O [guia deste projeto](CONTRIBUTING.md) explica o fluxo e o padrão de commits.

Encontrou um problema? Quem é do time pode abrir uma [issue](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/issues). Para falhas de segurança, use o [relato privado](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/security/advisories/new).

## Autores

- Dario Reis ([@darioreisjr](https://github.com/darioreisjr))

Veja também [todas as pessoas que contribuíram](https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/graphs/contributors).

## Licença

Distribuído sob a licença [MIT](LICENSE). Feito pela [Comunidade Café Bugado](https://cafebugado.com.br).
