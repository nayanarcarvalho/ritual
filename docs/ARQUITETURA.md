# Arquitetura (resumo)

- Aplicativo de página única em JavaScript puro (sem frameworks, sem build). `js/app.js` ≈ 122 KB, `css/app.css` ≈ 10 KB.
- Estado em memória (`S`, `G`, `CFG`) + camada de armazenamento no mesmo arquivo: IndexedDB `ritual` v1, loja `registros`
  (campos: id, tipo, categoria, data, criado, atualizado, origem, ordem, conteudo; índices `tipo` e `data`).
- Escrita incremental (`persistir`): compara com um cache e grava só o que mudou, em transação única.
- Backup JSON `{app:"RITUAL", formato:1, exportadoEm, totalRegistros, integridade, registros[]}` (importa/mescla/substitui com validação).
- Dependências externas: nenhuma (as fontes do Google foram removidas; use fontes do sistema ou embuta-as).
- PWA: `service-worker.js` (cache versionado `ritual-<versão>`, sem skipWaiting automático), `js/pwa.js` (registro, aviso de atualização, indicador offline, instalação), `manifest.json`.
- Para o Android (Capacitor): a interface usa as funções `todos`, `tx`, `persistir`, `aplicar` como fronteira de armazenamento;
  trocar IndexedDB por SQLite significa reimplementar essas funções mantendo o formato de registro e o backup JSON.
- Pendência conhecida: o código ainda é um arquivo único (`app.js`); modularizar fica para a etapa do Android.
