/* Ritual - camada PWA: service worker, aviso de atualizacao, indicador offline e instalacao.
   Nao altera dados nem o IndexedDB. */
(function(){
const V=self.APP_VERSION||'?';window.APP_VERSION=V;
const PWA=window.PWA={versao:V,sw:'indisponivel (precisa de HTTPS ou localhost)',offlinePronto:false,persistente:null,instalado:false,evt:null,msg:''};
const mk=(id,html)=>{const d=document.createElement('div');d.id=id;d.innerHTML=html;document.getElementById('app').appendChild(d);return d};
const chip=mk('offl','Sem conexão: o Ritual continua funcionando e salvando neste aparelho.');chip.setAttribute('role','status');chip.hidden=navigator.onLine;
const atualizaRede=()=>{chip.hidden=navigator.onLine};addEventListener('online',atualizaRede);addEventListener('offline',atualizaRede);
const upd=mk('upd','<span>Nova versão do Ritual disponível. Termine o que estiver escrevendo e toque em Atualizar. Seus dados não serão apagados.</span><div><button class="btn" id="updb">Atualizar</button> <button class="btn ghost" id="updx">Depois</button></div>');upd.hidden=true;upd.setAttribute('role','status');
let reg=null,recarregar=false;const mostrar=()=>{upd.hidden=false};
document.getElementById('updx').onclick=()=>{upd.hidden=true};
document.getElementById('updb').onclick=async()=>{try{if(window.persistir)await persistir()}catch(e){}recarregar=true;const w=reg&&reg.waiting;if(w)w.postMessage('SKIP_WAITING');else location.reload()};
const seguro=location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1';
if('serviceWorker' in navigator&&seguro){
navigator.serviceWorker.register('service-worker.js',{updateViaCache:'none'}).then(r=>{reg=r;PWA.sw='registrado';if(r.waiting&&navigator.serviceWorker.controller)mostrar();
r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)mostrar()})});
setInterval(()=>r.update().catch(()=>{}),30*60*1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(e=>{PWA.sw='erro: '+e.message});
navigator.serviceWorker.ready.then(()=>{PWA.offlinePronto=true});
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(recarregar)location.reload()});
}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(g=>{PWA.persistente=g}).catch(()=>{});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();PWA.evt=e;if(window.S&&S.tab==6&&!S.cf)draw(1)});
addEventListener('appinstalled',()=>{PWA.instalado=true;PWA.evt=null});
PWA.instalar=async()=>{if(!PWA.evt)return;PWA.evt.prompt();const r=await PWA.evt.userChoice;PWA.msg=r.outcome==='accepted'?'Instalação aceita. Procure o Ritual na tela inicial ou no menu de aplicativos.':'Instalação cancelada.';PWA.evt=null;draw(1)};
const base=SC[6];
SC[6]=function(){let h=base();
if(!S.cf)h+=`<div class='card pad'><h3>Instalar o Ritual</h3><p class='sm'>No Android (Chrome): menu ⋮ e Instalar app ou Adicionar à tela inicial. No computador: ícone de instalar na barra de endereço do Chrome ou Edge.</p>${PWA.evt?`<button class='btn' onclick='PWA.instalar()'>Instalar o Ritual</button>`:`<p class='sm it'>O botão de instalação só aparece quando o navegador oferece essa opção para este endereço.</p>`}${PWA.msg?`<p class='sm'>${esc(PWA.msg)}</p>`:''}</div>`;
if(S.cf=='priv')h+=`<div class='card pad'><h3>Aplicativo</h3><p class='sm'>Versão: <b>${esc(PWA.versao)}</b></p><p class='sm'>Funcionamento offline: <b>${PWA.offlinePronto&&navigator.serviceWorker&&navigator.serviceWorker.controller?'pronto (arquivos guardados neste aparelho)':'ainda não ativado nesta sessão'}</b>. Service worker: ${esc(PWA.sw)}.</p><p class='sm'>Armazenamento persistente: <b>${PWA.persistente===true?'concedido':PWA.persistente===false?'não concedido (o navegador pode apagar os dados em caso de pouco espaço)':'não informado'}</b>.</p><p class='sm it'>Seus dados pertencem a este endereço (${esc(location.origin)}). Se o endereço mudar, exporte um backup antes e restaure no novo endereço.</p></div>`;
return h};
})();
