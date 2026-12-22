# Atualizar a publicação no GitHub (sem apagar o repositório)

Você não precisa apagar nem recriar o repositório. Envie os arquivos por cima: nomes iguais são substituídos.

## Versão 1.0.2: correção do horário das doses
Só **dois arquivos** mudaram em relação à 1.0.1 que você já publicou:
- `js/app.js`
- `js/version.js`
(Opcionais: os guias `.md` e `SHA256.txt`.) Todo o resto continua igual.

### Antes de atualizar
1. Abra o Ritual no celular e **exporte um backup** (⚙ > Backup & Segurança > Exportar backup). A atualização não mexe nos seus dados, mas o backup é a sua garantia.

### Como enviar
1. Extraia o novo `ritual-pwa.zip` e abra a pasta `ritual-pwa`.
2. No GitHub, abra o repositório `ritual`, entre na pasta `js` e clique em **Add file > Upload files**. (Também funciona arrastar tudo de uma vez, como na primeira publicação.)
3. Arraste `app.js` e `version.js` (da pasta `js` do ZIP) para a página. Confira que a lista mostra `js/app.js` e `js/version.js` se estiver enviando pela raiz do repositório.
4. **Commit changes** (pode escrever "Versão 1.0.2").
5. Espere 2 a 5 minutos.

### Conferir e atualizar no celular
1. Abra `https://nayanarcarvalho.github.io/ritual/verificar.html`: todas as linhas devem estar **OK**.
2. No celular, abra o Ritual **com internet**. Aparece "Nova versão do Ritual disponível". Toque em **Atualizar** (se não aparecer na hora, feche e abra o app de novo depois de alguns minutos).
3. Confira em ⚙ > Privacidade e armazenamento: "Versão: 1.0.2".
4. Em Cuidados, abra "Histórico de doses" no seu medicamento e veja se suas doses continuam lá.

## Como corrigir o horário de uma dose
Cuidados > cartão do medicamento > **Histórico de doses** > **Corrigir** na dose > informe a data e o horário em que realmente tomou > **Salvar correção**.
- A correção altera a própria dose (não cria outra). O horário em que você registrou fica guardado e aparece como "registrado às".
- Se mudar a data, a dose é movida para o outro dia (se esse dia já tiver uma dose desse medicamento, o app avisa).
- O horário programado do medicamento e os lembretes não mudam.

## Se a página abrir em branco
Veja `PUBLICAR-PASSO-A-PASSO.md` e `verificar.html`: normalmente é porque as pastas `css`, `js` ou `icons` não foram enviadas.
