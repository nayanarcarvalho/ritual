# Segurança dos dados

Onde ficam: no navegador do seu celular (IndexedDB), ligados ao endereço do site. Não existe nuvem nem sincronização.

## Quando exportar um backup
1. Antes do primeiro teste (do Ritual do Claude, que tem seus dados atuais).
2. Depois de reunir os primeiros dados reais no celular.
3. Pelo menos uma vez por semana, e depois de registros importantes.
4. **Sempre antes de tocar em Atualizar** (nova versão do app).
5. Antes de mudar de endereço ou de hospedagem.
6. Antes de **desinstalar** o app, limpar os dados do Chrome ou do app, trocar de celular, restaurar de fábrica ou formatar.
Guarde uma cópia fora do aparelho (e-mail para você, nuvem pessoal ou computador). O backup é um arquivo de texto legível, sem senha: guarde em lugar seguro.

## O que pode apagar seus dados (evite, e sempre com backup)
- Limpar "Cookies e dados de sites" no Chrome, ou "Limpar armazenamento/dados" do app nas configurações do Android.
- Desinstalar o Ritual (o Android pode oferecer apagar os dados junto).
- Mudar o endereço do site: o novo endereço começa vazio.
- Pouco espaço no celular, se o navegador não conceder armazenamento persistente (veja em ⚙ > Privacidade).

## Atualizações
- A atualização troca só os arquivos do aplicativo; ela não mexe no IndexedDB. Isso foi testado em Chromium de computador (dados antes e depois conferidos, sem registros apagados ou duplicados). **Não foi testado em Android real**: por isso o backup antes de atualizar.
- O Ritual só atualiza quando você toca em Atualizar, e salva o que estava em andamento antes.
- Se um dia a estrutura do banco precisar mudar, a migração será feita e testada antes de ser publicada.

## Se perder dados
Restaure o backup mais recente (⚙ > Backup & Segurança > Restaurar backup > Mesclar). Restaurar um backup antigo nunca apaga dados atuais no modo Mesclar.
