# Roteiro de teste no Android

Antes de começar: **no Ritual do Claude (Artifact), exporte um backup** (⚙ > Backup & Segurança > Exportar backup) e guarde o arquivo em local seguro (por exemplo, enviando para você mesma por e-mail). Assim seus dados reais continuam protegidos, aconteça o que acontecer neste teste.

Regra do teste: **não limpe dados do navegador, não limpe o armazenamento do app e não desinstale o app** durante os testes (isso pode apagar os registros).
Use dados de teste nesta primeira rodada. Depois, se tudo passar, você restaura seu backup real (item F).

Material: Chrome atualizado no Android, Wi-Fi e o endereço HTTPS do Ritual.

## A. Instalação
- [ ] Abrir o endereço no Chrome. O Ritual carrega e navega. Espere uns 10 segundos (ele guarda os arquivos para usar offline).
- [ ] Menu ⋮ do Chrome: aparece **Instalar app** (ou Adicionar à tela inicial). Também pode aparecer o botão "Instalar o Ritual" em ⚙ Configurações.
- [ ] Instalar. Confirmar que o ícone do sol dourado aparece na tela inicial / lista de apps, com o nome "Ritual".

## B. Abertura como aplicativo
- [ ] Abrir pelo ícone: aparece uma tela de abertura vinho com o sol (pode ser rápida).
- [ ] Sem barra de endereço do navegador (modo aplicativo).
- [ ] A barra de status e o topo não cobrem o conteúdo; o ⚙ aparece no canto superior direito.

## C. Seis áreas
- [ ] Início: carta do dia revela com animação; intenção selada.
- [ ] Cuidados: registrar a tomada, adicionar água (botões e quantidade personalizada).
- [ ] Almanaque: mudar de mês, tocar num dia, abrir uma ficha de fase.
- [ ] Grimório: abrir uma erva, criar uma anotação em uma carta do Tarot.
- [ ] Rituais & práticas: criar um ritual e registrar uma prática no Diário.
- [ ] Evolução: registrar sono e humor, marcar um hábito, olhar o relatório.
- [ ] ⚙ Configurações: abrir cada seção.

## D. Persistência
- [ ] Fechar o app pelas telas recentes (deslizar para fechar) e reabrir: tudo continua.
- [ ] Reiniciar o celular (opcional) e abrir de novo: tudo continua.
- [ ] Em ⚙ > Privacidade, ver o estado do armazenamento (Disponível) e se o "armazenamento persistente" foi concedido.

## E. Offline
- [ ] Ativar o **modo avião** (e desligar o Wi-Fi). Abrir o Ritual pelo ícone: abre normalmente, com um aviso discreto de "Sem conexão".
- [ ] Criar um registro offline, fechar e reabrir ainda offline: continua lá.
- [ ] Desligar o modo avião: o aviso some.

## F. Backup e restauração
- [ ] ⚙ > Backup & Segurança > **Exportar backup**. Confirmar na pasta **Downloads** (app Arquivos) que o arquivo `ritual-backup-...json` existe. Se o celular não baixar, use "Ver texto do backup" e copie o texto.
- [ ] Mandar uma cópia do arquivo para fora do celular (e-mail ou nuvem pessoal).
- [ ] **Restaurar backup**: escolher o arquivo e conferir o resumo. Usar **Mesclar** primeiro.
- [ ] Opcional e com atenção: restaurar seu backup REAL (o exportado do Artifact no início). Mesclar mantém o que você já tem; Substituir apaga os dados atuais e pede confirmação.

## G. Visual e uso
- [ ] Textos legíveis, botões fáceis de tocar com o polegar.
- [ ] O teclado não cobre o campo que você está digitando e o menu inferior continua acessível.
- [ ] Menu inferior com os 6 ícones visíveis, sem corte; nada passa da largura da tela.
- [ ] Girar a tela (se usar na horizontal) e voltar.
- [ ] Anotar qualquer coisa estranha: texto cortado, botão fora da tela, tela branca, lentidão.

## Se algo falhar
Mande para mim, sem senhas: modelo do celular, versão do Chrome, o passo (A a G), o que apareceu e uma captura de tela.
