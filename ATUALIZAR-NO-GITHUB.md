# Atualizar a publicação no GitHub (sem apagar o repositório)

Você não precisa apagar nem recriar o repositório. Basta enviar os arquivos por cima: nomes iguais são substituídos.

## Quais arquivos substituir/enviar nesta correção (versão 1.0.1)
**Obrigatório: as pastas que estavam faltando** (é isso que faz a página abrir em branco):
- `css/app.css`, `css/fonts.css`
- `js/app.js`, `js/pwa.js`, `js/version.js`
- `icons/icon.svg`, `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-maskable-512.png`, `icons/apple-touch-icon.png`, `icons/favicon-32.png`

**Também substituir (mudaram nesta versão):** `index.html`, `service-worker.js`, `js/version.js`.
**Novo arquivo:** `verificar.html`.
**Opcionais (documentação):** `PUBLICAR-PASSO-A-PASSO.md`, `ATUALIZAR-NO-GITHUB.md`, `LEIA-ME.md`, `SHA256.txt`.
`manifest.json` não mudou.

O jeito mais simples e seguro: envie **tudo de novo**, como abaixo.

## Como enviar
1. Extraia o novo `ritual-pwa.zip` e abra a pasta `ritual-pwa`.
2. No GitHub, abra o repositório `ritual` > **Add file** > **Upload files**.
3. No Explorador de Arquivos, dentro de `ritual-pwa`, aperte **Ctrl+A** e **arraste tudo (arquivos e pastas)** para a página do GitHub. Não use "choose your files".
4. Confira na lista da página se aparecem `css/app.css`, `js/app.js`, `icons/icon.svg` etc. Se só aparecerem arquivos soltos, arraste também as pastas `css`, `js` e `icons`.
5. **Commit changes** (pode escrever "Correção 1.0.1").
6. Espere 2 a 5 minutos.

## Conferir
1. Abra `https://nayanarcarvalho.github.io/ritual/verificar.html`: todas as linhas devem estar **OK**.
2. Abra `https://nayanarcarvalho.github.io/ritual/` em uma **janela anônima** (isso evita o navegador mostrar a página em branco antiga guardada por alguns minutos). O Ritual deve abrir. Em ⚙ > Privacidade e armazenamento, confira "Versão: 1.0.1".
3. Só depois siga o `TESTE-NO-ANDROID.md`.

## Importante
- Não limpe os dados do navegador por causa deste problema. Como o app nunca chegou a abrir nesse endereço, não há dados nele; mas o hábito de não limpar dados evita perdas no futuro.
- Se, mesmo arrastando, as pastas não subirem, me avise: preparo uma versão com todos os arquivos soltos na mesma pasta, que não exige enviar pastas.
