# Build e publicação no Android

Nenhum passo publica sozinho. Não há chaves de assinatura no repositório.

## Configuração

| Item               | Onde                                 | Situação                                                                 |
| ------------------ | ------------------------------------ | ------------------------------------------------------------------------ |
| Identificador      | `ANDROID_PACKAGE` em `app.config.ts` | Definitivo: `br.com.cafebugado.eventos`                                  |
| Versão             | `version` e `versionCode`            | Calculadas na release; fora dela, use `APP_VERSION` e `APP_VERSION_CODE` |
| Variáveis públicas | `.env.example`                       | Tudo com `EXPO_PUBLIC_` fica visível no app                              |
| Ícone              | `assets/`                            | Recorte do mascote, a aprovar                                            |

## APK de teste

**EAS (nuvem).** Exige conta Expo; o plano gratuito tem limites.

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

Na primeira vez, o EAS cria o projeto na sua conta e pede para registrar o `projectId` em `app.config.ts`.

**GitHub Actions.** O workflow manual `Android` gera um APK e roda o Maestro, sem segredos.

**Local.** Com JDK 17 e Android SDK:

```bash
npx expo prebuild --platform android --clean
cd android
./gradlew :app:assembleRelease
```

O APK sai em `android/app/build/outputs/apk/release/`. Ele usa a assinatura de depuração do modelo do Expo e não serve para a loja. No Windows, use `.\gradlew.bat`.

## Release automática

Cada merge na `main` com `feat`, `fix`, `perf` ou mudança incompatível dispara o workflow `Release`: calcula a versão, compila o APK de teste, cria a tag e a release no GitHub. A primeira será a 0.1.0. O Maestro ainda não bloqueia a release; depois que os fluxos passarem uma vez, troque `e2e: false` por `true` em `release.yml`.

## AAB da loja

Antes de gerar, ponha em `eas.json`, no perfil `production`, o `APP_VERSION` igual ao da última release. O `versionCode` fica no EAS e aumenta sozinho a cada build.

`npx eas-cli@latest build --platform android --profile production` gera o AAB. O EAS pode criar e guardar a chave de envio; decida antes quem na comunidade será responsável por ela.

## Checklist da Google Play

Confira as regras no Play Console antes de enviar. As abaixo foram consultadas em 28/12/2026.

- [x] Conta de desenvolvedor (taxa única de US$ 25). Hoje é uma conta pessoal.
- [x] Identificador definitivo. Ele não muda depois do primeiro envio.
- [ ] Assinatura de apps do Google Play ativada e chave de envio guardada.
- [ ] `targetSdk` 36 ou superior ([regra](https://support.google.com/googleplay/android-developer/answer/11926878)). O SDK 58 usa 36.
- [ ] Contas pessoais criadas após 13/11/2023: teste fechado com 12 pessoas por 14 dias seguidos ([regra](https://support.google.com/googleplay/android-developer/answer/14151465)).
- [x] Política de privacidade publicada em uma URL.
- [x] Segurança dos dados: sem cadastro; favoritos e tema ficam no aparelho; se o Sentry for ligado, declarar dados de falha.
- [x] Classificação de conteúdo, textos e capturas de tela.
- [ ] Teste em aparelho real, com TalkBack e fonte ampliada.

## Privacidade

A política está em [PRIVACIDADE.md](../PRIVACIDADE.md). O link para o Play Console e para a tela Sobre é o da `main`: `https://github.com/Comunidade-Cafe-Bugado/eventos-mobile/blob/main/PRIVACIDADE.md`.

Atualize a política e o formulário de segurança dos dados **antes** de lançar qualquer mudança que envie dados novos, como ligar o Sentry, usar análise de uso ou pedir uma permissão.

## App Links

Hoje funciona apenas `eventoscafebugado://eventos/<slug>`. Para abrir `https://eventos.cafebugado.com.br/eventos/<slug>` no app:

1. Publicar `/.well-known/assetlinks.json` no portal, com o identificador e o SHA-256 do certificado da Google Play.
2. Adicionar em `android.intentFilters`, com `autoVerify: true`, o domínio e o prefixo `/eventos/`.
3. Verificar com `adb shell pm get-app-links <identificador>`.
