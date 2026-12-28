# Como contribuir

Para participar, você precisa estar no time `eventos-mobile`. O [guia da comunidade](https://github.com/Comunidade-Cafe-Bugado/.github/blob/main/CONTRIBUTING.md) explica como entrar. Este guia cobre o que é próprio do projeto.

## Preparar

Siga o [README](README.md). O `pnpm install` também ativa os hooks do Git. No VS Code, aceite as extensões recomendadas para formatar ao salvar.

## Fluxo

```text
feat/*, fix/*, docs/*...  ──►  develop  ──►  main (gera a release)
```

1. Atualize a `develop` e crie sua branch: `git switch -c feat/filtro-por-estado develop`. O nome é `tipo/nome-curto`, em minúsculas, com os tipos da tabela de commits.
2. Faça commits pequenos no padrão abaixo.
3. Rode `pnpm verificar`.
4. Abra o PR para a `develop`. O título segue o mesmo padrão dos commits, porque vira a mensagem final.
5. Com 1 aprovação e o CI verde, faça squash. O GitHub apaga a branch sozinho.
6. Apague também a cópia local: `git switch develop && git pull --prune && git branch -D feat/filtro-por-estado`.

Só a `main` e a `develop` são permanentes. Não reaproveite uma branch depois do merge: crie outra.

A `main` só recebe PRs da `develop`, com 2 aprovações e **merge commit**. Não use squash nela: os históricos se separam e a versão deixa de ser calculada certo.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/) em português do Brasil, **sem `Co-Authored-By`**:

```text
tipo(escopo): descrição no presente, sem ponto final
```

| Tipo       | Quando usar                             | Efeito na versão |
| ---------- | --------------------------------------- | ---------------- |
| `feat`     | Nova funcionalidade                     | 0.**1**.0        |
| `fix`      | Correção de bug                         | 0.0.**1**        |
| `perf`     | Melhoria de desempenho                  | 0.0.**1**        |
| `refactor` | Reorganização sem mudar o comportamento | nenhum           |
| `style`    | Só formatação                           | nenhum           |
| `test`     | Testes                                  | nenhum           |
| `docs`     | Documentação                            | nenhum           |
| `build`    | Build e dependências nativas            | nenhum           |
| `ci`       | Workflows                               | nenhum           |
| `chore`    | Manutenção                              | nenhum           |
| `revert`   | Desfaz um commit                        | nenhum           |

Mudança incompatível leva `!`: `feat(favoritos)!: troca o formato salvo`. Ela aumenta a versão principal.

- O escopo é opcional e diz a área: `inicio`, `explorar`, `detalhes`, `favoritos`, `agenda`, `galeria`, `preferencias`, `api`, `tema`, `deps`.
- A descrição começa com minúscula e tem até 72 caracteres.

```text
✔ feat(explorar): adiciona filtro por estado
✔ fix(agenda): corrige horário de eventos sem duração
✖ feat: add state filter            (inglês)
✖ Ajustes                           (sem tipo)
```

## O que é verificado

| Quando          | O quê                                                             |
| --------------- | ----------------------------------------------------------------- |
| Ao salvar       | Prettier e ESLint, no VS Code                                     |
| `git commit`    | ESLint e Prettier nos arquivos alterados; mensagem com Commitlint |
| `git push`      | Tipos do TypeScript                                               |
| PR              | Lint, testes, bundle Android, auditoria, CodeQL, título e commits |
| Merge na `main` | Versão, APK de teste e release no GitHub                          |

O Commitlint reconhece só os começos mais comuns em inglês. Quem revisa confere o restante.

## Código

ESLint e Prettier cuidam de formato, ordem de imports e tipos. As convenções que eles não alcançam estão em [CLAUDE.md](CLAUDE.md) e valem para todos. Pacotes nativos entram com `npx expo install`, que escolhe a versão compatível.

## Proteção das branches

| Regra                     | `develop`                                               | `main`                   |
| ------------------------- | ------------------------------------------------------- | ------------------------ |
| Recebe PRs de             | Qualquer branch no padrão                               | Só da `develop`          |
| Aprovações                | 1                                                       | 2                        |
| Tipo de merge             | Squash                                                  | Merge commit             |
| Verificações obrigatórias | Lint, Testes, Build, Auditoria de Segurança e Mensagens | As mesmas e Origem do PR |
| Conversas resolvidas      | Sim                                                     | Sim                      |
| Push direto e force push  | Bloqueados                                              | Bloqueados               |
| Exclusão da branch        | Bloqueada                                               | Bloqueada                |

Só Owners da organização mudam essas regras, em **Settings** > **Rules**.

Se o PR tiver commits de mais de uma pessoa, o GitHub acrescenta `Co-authored-by` no squash. Apague essas linhas na caixa de confirmação do merge.
