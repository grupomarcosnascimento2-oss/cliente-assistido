/* Paróquia Assistida (1.95.0, pedido do Marcos em 18/12/2026): a versão do CA para paróquias católicas.
   É o MESMO app, com o segmento 'paroquia' (segmentos.js): marca, vocabulário (contatos e clientes viram paroquianos,
   loja vira paróquia, dono vira gestor, funcionário vira operador) e grupos de situação (Novos paroquianos,
   Participantes ativos, Afastados, Outros).
   Este arquivo cuida das PASTORAIS E MOVIMENTOS: cada paroquiano pode estar em VÁRIAS (c.pastorais = [ids]).
   Dizimistas é uma delas, só como grupo: o CA não guarda valor nem data de dízimo (decisão do Marcos).
   As pastorais servem de filtro em Contatos (#filtroPastoral), em massa (#bulkPast) e no público da campanha
   (aud.pastorais, em matchAud: entra quem está em pelo menos uma das marcadas). Lista fixa por enquanto;
   o cadastro próprio de cada paróquia vem depois (stores.recursos.pastorais poderá substituir esta lista). */
'use strict';
(function () {
  const PADRAO = [
    ['dizimistas', 'Dizimistas'],
    ['catequese', 'Catequese'],
    ['liturgia', 'Liturgia'],
    ['mesc', 'Ministros Extraordinários da Sagrada Comunhão (MESC)'],
    ['musica', 'Pastoral da Música / Ministério de Música'],
    ['batismo', 'Pastoral do Batismo'],
    ['familiar', 'Pastoral Familiar'],
    ['juventude', 'Pastoral da Juventude / Grupo de Jovens'],
    ['rcc', 'Renovação Carismática Católica (Grupo de Oração)'],
    ['pascom', 'Pastoral da Comunicação (PASCOM)'],
    ['acolitos', 'Acólitos e Coroinhas'],
    ['acolhida', 'Pastoral da Acolhida'],
    ['legiao', 'Legião de Maria'],
    ['apostolado', 'Apostolado da Oração'],
    ['terco', 'Terço dos Homens'],
    ['ecc', 'Encontro de Casais com Cristo (ECC)'],
    ['crianca', 'Pastoral da Criança'],
    ['saude', 'Pastoral da Saúde'],
    ['vicentinos', 'Vicentinos (SSVP)'],
    ['idosa', 'Pastoral da Pessoa Idosa']
  ];
  const lista = () => { const r = (((window.CA_ACCESS || {}).loja || {}).recursos || {}).pastorais; return Array.isArray(r) && r.length ? r : PADRAO; };
  Object.defineProperty(window, 'CA_PASTORAIS', { get: lista, configurable: true });
  window.CA_pastNome = id => { const p = lista().find(x => x[0] === id); return p ? p[1] : id; };
  const eh = () => !!(window.CA_segmento && window.CA_segmento() === 'paroquia');
  const esc2 = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const opcoes = (todas) => (todas ? '<option value="">⛪ Todas as pastorais</option>' : '') + lista().map(([k, v]) => `<option value="${k}">${esc2(v)}</option>`).join('');

  // Chamado por CA_aplicarSegmento (segmentos.js) quando o acesso da loja chega.
  window.CA_parIniciar = function () {
    if (!eh()) return;
    const fp = document.getElementById('filtroPastoral'); if (fp) { const v = fp.value; fp.innerHTML = opcoes(true); fp.value = v; }
    const bp = document.getElementById('bulkPast'); if (bp) bp.innerHTML = opcoes(false);
    // os rótulos dos grupos mudaram (GROUPS): refaz os seletores que o app preencheu ao carregar
    if (typeof groupOptions === 'function') {
      const fg = document.getElementById('filtroGrupo'); if (fg) { const v = fg.value || 'todos'; fg.innerHTML = groupOptions(v, true); fg.value = v; }
      const bg = document.getElementById('bulkGrp'); if (bg) { const v = bg.value || 'frequentes'; bg.innerHTML = groupOptions(v); bg.value = v; }
    }
    if (typeof renderAll === 'function') try { renderAll(); } catch (e) { /* app ainda carregando */ }
  };

  // Janela para escolher as pastorais de um paroquiano
  function janela(c) {
    let box = document.getElementById('pastJanela'); if (box) box.remove();
    box = document.createElement('div'); box.id = 'pastJanela'; box.className = 'supFundo'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    const tem = new Set(c.pastorais || []);
    box.innerHTML = `<div class="supCaixa incCaixa">
      <div class="supTopo"><div><b>⛪ Pastorais e movimentos</b><small>${esc2(c.name || c.num)}: marque todas de que participa</small></div></div>
      <div class="pastLista">${lista().map(([k, v]) => `<label class="ckl${tem.has(k) ? ' on' : ''}"><input type="checkbox" class="ck" data-pj="${k}"${tem.has(k) ? ' checked' : ''}> ${esc2(v)}</label>`).join('')}</div>
      <div class="row incBotoes"><button class="primary" data-pj-ok="1">Salvar</button><button data-pj-x="1">Cancelar</button></div>
    </div>`;
    document.body.appendChild(box); document.body.classList.add('supAberto');
    const fechar = () => { box.remove(); document.body.classList.remove('supAberto'); };
    box.addEventListener('change', e => { const k = e.target.closest('[data-pj]'); if (k) k.closest('label').classList.toggle('on', k.checked); });
    box.addEventListener('click', e => {
      if (e.target.closest('[data-pj-x]') || e.target === box) return fechar();
      if (!e.target.closest('[data-pj-ok]')) return;
      const antes = (c.pastorais || []).slice();
      c.pastorais = [...box.querySelectorAll('[data-pj]:checked')].map(x => x.dataset.pj);
      fechar(); save(); renderContatos();
      if (window.CA_log) window.CA_log('pastorais', { contato: c.name || '', pastorais: c.pastorais.map(window.CA_pastNome).join(', ') });
      const novas = c.pastorais.filter(p => !antes.includes(p));
      if (novas.length && typeof perguntarCampanhas === 'function') perguntarCampanhas([c]);
    });
  }

  document.addEventListener('click', e => {
    if (!eh()) return;
    const b = e.target.closest('[data-past]');
    if (b) { const c = S.contacts.find(x => x.id === b.dataset.past); if (c) janela(c); return; }
    const add = e.target.closest('#bulkPastAdd'), tira = e.target.closest('#bulkPastTira');
    if (!add && !tira) return;
    const p = document.getElementById('bulkPast').value; if (!p) return;
    const sel = S.contacts.filter(c => SEL.has(c.id));
    if (!sel.length) return;
    if (tira && !confirm(`Tirar ${sel.length} paroquiano(s) de "${window.CA_pastNome(p)}"?`)) return;
    sel.forEach(c => { const s = new Set(c.pastorais || []); add ? s.add(p) : s.delete(p); c.pastorais = [...s]; });
    SEL.clear(); save(); renderAll();
    showMsg('#importMsg', `${sel.length} paroquiano(s) ${add ? 'incluído(s) em' : 'retirado(s) de'} "${window.CA_pastNome(p)}".`);
    if (window.CA_log) window.CA_log(add ? 'incluiu_pastoral' : 'tirou_pastoral', { quantidade: sel.length, pastoral: window.CA_pastNome(p) });
    if (add && typeof perguntarCampanhas === 'function') perguntarCampanhas(sel);
    window.scrollTo(0, 0);
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'filtroPastoral' && typeof refilter === 'function') refilter();
  });
})();
