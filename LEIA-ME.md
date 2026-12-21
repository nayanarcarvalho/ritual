# Ritual (PWA) - instruções

**Se a publicação abrir em branco:** `ATUALIZAR-NO-GITHUB.md` e `verificar.html`.

**Comece por aqui:** `PUBLICAR-PASSO-A-PASSO.md` (publicar de graça), `TESTE-NO-ANDROID.md` (roteiro no celular) e `SEGURANCA-DOS-DADOS.md` (backups e atualizações).

Versão independente do Ritual: abre no navegador, instala como aplicativo e funciona offline.
Nenhum serviço externo é necessário. Seus dados ficam só no aparelho (IndexedDB do navegador).

## 1. Conteúdo da pasta
- `index.html`, `css/`, `js/`: o aplicativo (`js/app.js` é o código do Ritual; `js/pwa.js` cuida de instalação, offline e atualização).
- `manifest.json`: dados de instalação (nome, ícones, cores). `service-worker.js`: guarda o app para uso offline.
- `icons/`: ícones (192, 512, maskable 512, Apple, favicon e SVG). `fonts/`: veja `fonts/LEIA-ME.txt`.
- `iniciar-servidor.bat`: abre o Ritual no Windows. `_headers`: ajuste para hospedagens como Netlify e Cloudflare Pages.

## 2. Executar no Windows
1. Extraia o ZIP (botão direito, "Extrair tudo...").
2. Instale o Python se ainda não tiver (python.org, marque "Add Python to PATH").
3. Dê dois cliques em `iniciar-servidor.bat`. O navegador abre em `http://localhost:8080`.
4. **Use sempre a mesma porta (8080).** O navegador separa os dados por endereço: outra porta = outros dados.
Sem Python: `iniciar-servidor-node.bat` (precisa do Node.js).
Abrir `index.html` com dois cliques (endereço `file://`) mostra o app, mas **sem** instalação e **sem** modo offline do service worker, e os dados ficam presos a esse modo. Prefira o servidor.

## 3. Publicar em hospedagem HTTPS (necessário para instalar no celular)
O Android só oferece a instalação em endereço HTTPS (ou localhost). Publique a **pasta inteira**, mantendo a estrutura:
- Opções comuns com plano gratuito: GitHub Pages, Netlify (arrastar a pasta), Cloudflare Pages. Confira as condições atuais de cada uma.
- O app é 100% estático: não precisa de servidor, banco ou chaves.
- Depois de publicar, abra o endereço no celular. Atualizações: veja a seção 6.

## 4. Instalar
- **Android (Chrome):** abra o endereço HTTPS, menu ⋮ e "Instalar app" ou "Adicionar à tela inicial". Em Configurações do Ritual também aparece um botão quando o navegador oferece a instalação.
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço, ou menu e "Instalar Ritual".
- Teste no seu aparelho: a instalação real em Android não foi validada em um dispositivo físico por quem montou este pacote.

## 5. Dados, backup e mudança de endereço (importante)
- Cada endereço (`http://localhost:8080`, `https://seusite.exemplo`, o Artifact do Claude) tem seu **próprio** armazenamento. Mudar de endereço **não** leva os dados junto.
- Para migrar: no endereço antigo abra ⚙ Configurações > Backup & Segurança > **Exportar backup**; no novo endereço, **Restaurar backup** (Mesclar ou Substituir). O formato JSON é o mesmo de versões anteriores.
- Limpar os dados do navegador apaga os registros. Guarde backups em local seguro, fora do aparelho.

## 6. Atualizações
1. Altere os arquivos desejados e **aumente a versão** em `js/version.js` (ex.: 1.0.0 para 1.0.1). Sem isso o aparelho não percebe a mudança.
2. Publique a pasta de novo.
3. Quem já usa o app vê o aviso "Nova versão disponível" e escolhe quando **Atualizar** (o app salva o que está em andamento antes). Os dados do IndexedDB não são tocados.

## 7. Notificações
- Os lembretes de medicamento só disparam com o app aberto (e com permissão do navegador). Com o app fechado não há garantia de aviso.
- A versão Android com Capacitor usará notificações locais nativas, sem servidor.

## 8. Limitações conhecidas
- Instalação e funcionamento em Android real ainda não validados (é o objetivo do roteiro de teste). iPhone/Safari não foi considerado.
- Notificações só com o app aberto. Lembretes confiáveis com o app fechado ficam para a versão Android nativa.
- As fontes originais não vêm embutidas (o app usa fontes do sistema, ver `fonts/LEIA-ME.txt`).
- Dados separados por endereço, navegador e aparelho; sem sincronização; backup manual e sem senha.
- Imagens e fotos ainda não são suportadas. O código está em um arquivo único (`js/app.js`).
- O botão de download do backup depende do navegador; se falhar, o texto do backup fica disponível na tela.

## 9. Privacidade
Sem analytics, rastreadores, nuvem ou APIs. Nada é enviado para fora do aparelho.
