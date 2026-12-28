---
name: test-mobile
description: Roda os testes relevantes do app, investiga falhas até a causa e relata resultados reais.
---

**Entrada:** mudança ou área. Sem indicação, tudo.

1. Durante o trabalho, rode só a área: `pnpm test src/features/events`.
2. No fim, rode `pnpm lint`, `pnpm typecheck` e `pnpm test:ci`.
3. Em uma falha, reproduza isolado e descubra se o erro é do código ou do teste antes de mudar qualquer um.
4. Corrija a causa. Não pule teste, não aumente tempo limite e não afrouxe a verificação para passar.
5. Com `adb devices` mostrando um aparelho e o app instalado, rode `maestro test .maestro`.

**Saída:** comandos, totais, causa de cada falha e o que não foi executado, com o motivo.

**Limites:** teste automatizado não substitui conferência em aparelho; diga quando ela faltar.
