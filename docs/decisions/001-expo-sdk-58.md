# 001 Expo SDK 58

Data: 28/12/2026. Estado: aceita.

## Contexto

O app precisa de versões estáveis e compatíveis entre si. Na data, o `latest` do npm era o Expo 58.1.5; o SDK 59 ainda estava em `next`.

## Decisão

- Expo SDK 58, React Native 0.88.2, React 19.3.0, TypeScript 6.0. São as versões que o `expo install` recomenda.
- Node 22.22.1 ou superior, mínimo do lint-staged 17 (o SDK 58 pede 22.13), e pnpm 12.31.0 fixado em `packageManager`.
- Android 7 ou superior, `targetSdk` 36, que atende à exigência da Google Play desde 31/08/2026.
- `nodeLinker: hoisted`, para caminhos curtos no Windows e menos atrito com Gradle.
- ESLint 9, a versão usada pelo portal e aceita pela configuração do Expo.

## Consequências

- O desenvolvimento usa um build próprio (`expo-dev-client`). O Expo Go 58 também traz os módulos nativos necessários, inclusive o de `expo-calendar/legacy`; só a API nova do `expo-calendar` está bloqueada nele. O Sentry nativo não existe no Expo Go.
- `react-dom` e `@react-native/metro-config` estão em `overrides` só para alinhar dependências transitivas. Reveja ao trocar de SDK.
- Atualize com `npx expo install --fix` e confira com `npx expo-doctor`.
