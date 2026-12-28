---
name: release-android
description: Prepara a checklist de build e publicação Android, sem publicar nem gerar chaves.
---

**Entrada:** versão pretendida e tipo (APK de teste ou AAB da loja).

1. Leia `docs/release-android.md` e `docs/progress.md`.
2. Rode as quatro verificações do projeto e `npx expo-doctor`.
3. Rode `npx expo export --platform android` para validar o bundle.
4. Confira `version`, `versionCode`, identificador, ícone e permissões.
5. Consulte as regras atuais da Google Play nas páginas oficiais citadas no documento.
6. Atualize a checklist com o que foi conferido.

**Saída:** checklist com feito, pendente e responsável, mais o comando exato do próximo passo.

**Limites:** não execute `eas build`, `eas submit`, criação de chaves ou envio à loja. Entregue o comando para a pessoa rodar.
