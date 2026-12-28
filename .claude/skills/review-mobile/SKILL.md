---
name: review-mobile
description: Revisa mudanças do app quanto a acessibilidade, navegação Android, desempenho e regressões. Use antes de concluir uma alteração de interface.
---

**Entrada:** diff, arquivos ou tela. Sem indicação, use `git diff`.

1. Leia a spec da tela.
2. Acessibilidade: nome e papel nos controles, alvo de 48 dp, estado anunciado, texto que cresce sem cortar.
3. Navegação: botão voltar fecha modais primeiro, link direto funciona, área segura respeitada.
4. Estados: carregando, erro, vazio, dados antigos e sem internet.
5. Desempenho: listas longas virtualizadas, cartões memorizados, ícones importados um a um.
6. Datas: nenhuma conversão pelo fuso do aparelho.
7. Persistência: mudança de formato tem versão, migração e teste.

**Saída:** problemas por gravidade, com arquivo, linha, impacto e sugestão. Diga o que só pode ser visto em aparelho.

**Limites:** não edite arquivos, a menos que peçam a correção.
