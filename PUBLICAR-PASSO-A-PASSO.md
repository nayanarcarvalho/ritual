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
4. **Envie os arquivos**: no repositório, clique **Add file** e **Upload files**.
   - Selecione **tudo o que está dentro** da pasta `ritual-pwa` (não a pasta em si) e arraste para a página.
   - Confira que aparecem `index.html`, `manifest.json`, `service-worker.js` e as pastas `css`, `js`, `icons`, `fonts`, `docs`.
   - Se algum arquivo começado por ponto ou sublinhado (`.nojekyll`, `_headers`) não for aceito, tudo bem: nenhum dos dois é necessário no GitHub Pages.
   - Escreva "Primeira versão" e clique **Commit changes**.
5. **Ligue o site**: aba **Settings** do repositório, menu **Pages**. Em "Build and deployment": Source = **Deploy from a branch**; Branch = **main**, pasta **/ (root)**; **Save**.
6. **Espere 1 a 3 minutos** e recarregue a página. Vai aparecer "Your site is live at `https://SEUUSUARIO.github.io/ritual/`".
7. **Abra o endereço no computador**: o Ritual deve abrir. Em ⚙ Configurações > Privacidade e armazenamento, confira "Versão: 1.0.0".
8. Siga o `TESTE-NO-ANDROID.md`.

## Cuidados
- Nunca envie arquivos de backup (`.json` do Ritual) ao repositório: ele é público.
- Não compartilhe a senha da conta. Peça ajuda a mim sempre sem senhas, só com prints da tela.
- **O endereço define onde ficam seus dados.** Escolha o endereço definitivo antes de usar o Ritual com dados reais. Se mudar de endereço, exporte o backup antes (veja `SEGURANCA-DOS-DADOS.md`).

## Publicar uma atualização depois
1. **Exporte um backup** no Ritual.
2. No GitHub: abra `js/version.js`, clique no lápis, mude `1.0.0` para `1.0.1`, **Commit changes**. (Sem isso o celular não percebe a mudança.)
3. Substitua os arquivos alterados com **Add file > Upload files** (mesmo nome sobrescreve).
4. Espere alguns minutos. No celular, abra o Ritual com internet: aparece "Nova versão disponível". Termine o que estava escrevendo e toque em **Atualizar**.
