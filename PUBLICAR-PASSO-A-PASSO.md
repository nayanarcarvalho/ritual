# Publicar o Ritual de graça (GitHub Pages) - passo a passo

Você vai precisar de: um computador, o ZIP `ritual-pwa.zip` e cerca de 20 minutos.
Eu (Claude) não publico nada por você e você nunca deve me passar senhas.

## Por que GitHub Pages
- Gratuito para repositórios **públicos**, sem créditos mensais, sem prazo de validade e sem pausar o site por limite de uso.
- Limites oficiais atuais: site de até 1 GB e tráfego de cerca de 100 GB/mês (o Ritual tem ~0,3 MB).
- Desvantagens: o repositório (os arquivos do app) fica público (os seus dados NÃO ficam lá: ficam só no seu celular); o endereço tem uma subpasta (`usuario.github.io/ritual/`); o envio é feito por etapas manuais no site.
- Alternativas (comparadas em dezembro/2026; confira as condições atuais antes de decidir):
  - **Netlify Drop**: o mais fácil (arrastar a pasta). Mas o plano gratuito atual funciona por créditos (300 por mês, com cada publicação e o tráfego gastando créditos; sem créditos o site pausa) e, sem criar conta em até 1 hora, o site é apagado.
  - **Cloudflare**: a documentação deles hoje orienta projetos novos para "Workers", que é mais técnico para quem não programa. Os limites do Pages são folgados (arquivos de até 25 MiB, 20.000 arquivos no plano gratuito).

## Passo a passo
1. **Conta**: abra github.com e crie uma conta gratuita (Sign up). O nome de usuário que você escolher faz parte do endereço do app. Confirme o e-mail e, se possível, ative a verificação em duas etapas.
2. **Repositório**: clique no **+** (canto superior direito) e em **New repository**.
   - Repository name: `ritual`
   - Marque **Public**
   - Marque **Add a README file**
   - Clique **Create repository**.
3. **Descompacte o ZIP** no computador (botão direito, "Extrair tudo..."). Abra a pasta `ritual-pwa`: dentro dela estão `index.html`, `css`, `js`, `icons` etc.
4. **Envie os arquivos E as pastas** (este é o passo em que mais dá errado):
   - Abra a pasta `ritual-pwa` no Explorador de Arquivos, aperte **Ctrl+A** (seleciona arquivos **e pastas**: `css`, `js`, `icons`, `fonts`, `docs`) e **arraste tudo de uma vez para a página do GitHub** (Add file > Upload files). Não use o botão "choose your files": ele não envia pastas.
   - Antes de confirmar, confira na lista da página se aparecem caminhos como `css/app.css`, `js/app.js` e `icons/icon.svg`. Se aparecerem só arquivos soltos (index.html, manifest.json...), as pastas não foram incluídas: cancele e arraste as pastas `css`, `js` e `icons` também.
   - Se algum arquivo começado por ponto ou sublinhado (`.nojekyll`, `_headers`) não for aceito, tudo bem.
   - Escreva "Primeira versão" e clique **Commit changes**. Depois abra o repositório e confira que as pastas `css`, `js` e `icons` aparecem na lista.
5. **Ligue o site**: aba **Settings** do repositório, menu **Pages**. Em "Build and deployment": Source = **Deploy from a branch**; Branch = **main**, pasta **/ (root)**; **Save**.
6. **Espere 1 a 3 minutos** e recarregue a página. Vai aparecer "Your site is live at `https://SEUUSUARIO.github.io/ritual/`".
7. **Confira a publicação**: abra `https://SEUUSUARIO.github.io/ritual/verificar.html`. Ela lista cada arquivo como OK ou FALTA.
8. **Abra o endereço no computador**: o Ritual deve abrir. Em ⚙ Configurações > Privacidade e armazenamento, confira "Versão: 1.0.2".
9. Siga o `TESTE-NO-ANDROID.md`.

## Cuidados
- Nunca envie arquivos de backup (`.json` do Ritual) ao repositório: ele é público.
- Não compartilhe a senha da conta. Peça ajuda a mim sempre sem senhas, só com prints da tela.
- **O endereço define onde ficam seus dados.** Escolha o endereço definitivo antes de usar o Ritual com dados reais. Se mudar de endereço, exporte o backup antes (veja `SEGURANCA-DOS-DADOS.md`).

## Publicar uma atualização depois
1. **Exporte um backup** no Ritual.
2. No GitHub: abra `js/version.js`, clique no lápis, mude `1.0.0` para `1.0.1`, **Commit changes**. (Sem isso o celular não percebe a mudança.)
3. Substitua os arquivos alterados com **Add file > Upload files** (mesmo nome sobrescreve).
4. Espere alguns minutos. No celular, abra o Ritual com internet: aparece "Nova versão disponível". Termine o que estava escrevendo e toque em **Atualizar**.

## Se a página abrir em branco
Quase sempre é porque as pastas `css`, `js` ou `icons` não foram enviadas (o Console do Chrome mostra erros 404 para `app.js`, `app.css` etc.). Abra `.../ritual/verificar.html` para ver o que falta e siga `ATUALIZAR-NO-GITHUB.md`. Depois de corrigir, espere alguns minutos e teste em uma janela anônima (não limpe os dados do navegador).
