/* Paróquia Assistida (1.95.0, pedido do Marcos em 18/12/2026): a versão do CA para paróquias católicas.
   É o MESMO app, com o segmento 'paroquia' (segmentos.js): marca, vocabulário (contatos e clientes viram paroquianos,
   loja vira paróquia, dono vira gestor, funcionário vira operador) e grupos de situação (Novos paroquianos,
   Participantes ativos, Afastados, Outros).
   Este arquivo cuida das PASTORAIS E MOVIMENTOS: cada paroquiano pode estar em VÁRIAS (c.pastorais = [ids]).
   Dizimistas é uma delas, só como grupo: o CA não guarda valor nem data de dízimo (decisão do Marcos).
   As pastorais servem de filtro em Contatos (#filtroPastoral), em massa (#bulkPast) e no público da campanha
   (aud.pastorais, em matchAud: entra quem está em pelo menos uma das marcadas). Lista fixa por enquanto;
   o cadastro próprio de cada paróquia vem depois (stores.recursos.pastorais poderá substituir esta lista).
   Desde a 1.97.0 também cuida das datas especiais (casamento e batismo) e do cartão dos afastados (fim do arquivo). */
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
    if (e.target.id === 'parMsgCas') { S.parMsgCas = e.target.value.trim() || MSG.cas; save(); window.CA_parRender(); }
    if (e.target.id === 'parMsgBat') { S.parMsgBat = e.target.value.trim() || MSG.bat; save(); window.CA_parRender(); }
  });

  /* ---------- 1.97.0 (etapa 3): datas especiais (casamento e batismo) e o cuidado com os afastados ----------
     c.casamento e c.batismo: '--MM-DD' (só dia e mês) ou 'AAAA-MM-DD' (com o ano). No dia, a tela Hoje mostra
     o cartão #parDatasCard com o botão de enviar (como o aniversário: fora das esperas da campanha).
     Enviado no ano: c.casSent / c.batSent = ano. Mensagens em S.parMsgCas / S.parMsgBat (viajam no estado). */
  const MSG = {
    cas: 'Oi, {nome}! Hoje é aniversário do seu casamento 💍 A comunidade da {loja} agradece a Deus pela vida de vocês e reza pelo seu lar. Que o Senhor abençoe sempre a sua família! 🙏',
    bat: 'Oi, {nome}! Hoje é aniversário do seu batismo 🕊️ O dia em que você se tornou filho(a) de Deus. A comunidade da {loja} celebra com você e reza pela sua caminhada de fé!'
  };
  const TIPOS = { cas: { campo: 'casamento', env: 'casSent', ic: '💍', nome: 'casamento', msg: () => S.parMsgCas || MSG.cas }, bat: { campo: 'batismo', env: 'batSent', ic: '🕊️', nome: 'batismo', msg: () => S.parMsgBat || MSG.bat } };
  const ano = () => String(new Date().getFullYear());
  const md = d => { const x = String(d || '').replace(/[^0-9]/g, ''); return x.length >= 4 ? x.slice(-4, -2) + '-' + x.slice(-2) : ''; };
  const mdDe = dt => String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  const ativo = c => !c.excluded && c.status !== 'saiu' && !c.semZap;
  const dm = v => { const k = md(v); return k ? k.slice(3) + '/' + k.slice(0, 2) : ''; };
  const anos = v => { const y = /^(\d{4})-/.exec(v || ''); return y ? new Date().getFullYear() - +y[1] : 0; };
  function texto(t, c) { return phRamo(TIPOS[t].msg(), c).replace(/\{nome\}/gi, firstName(c.name)).replace(/\s+([,!?.])/g, '$1').replace(/,\s*!/g, '!'); }

  window.CA_parRender = function () {
    const card = document.getElementById('parDatasCard'); if (!card) return;
    if (!eh()) { card.classList.add('hide'); const a = document.getElementById('afastCard'); if (a) a.classList.add('hide'); return; }
    const hoje = mdDe(new Date()), itens = [], prox = [];
    S.contacts.forEach(c => {
      if (!ativo(c)) return;
      Object.keys(TIPOS).forEach(t => {
        const v = c[TIPOS[t].campo]; if (!v) return;
        if (md(v) === hoje) itens.push({ c, t });
        else for (let i = 1; i <= 7; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (md(v) === mdDe(d)) { prox.push({ c, t, i }); break; } }
      });
    });
    const feitos = itens.filter(({ c, t }) => c[TIPOS[t].env] === ano()).length;
    document.getElementById('parDatasResumo').textContent = itens.length ? `${itens.length} data(s) especial(is) hoje · ${feitos} mensagem(ns) enviada(s).` : 'Nenhum aniversário de casamento ou de batismo hoje.';
    document.getElementById('parDatasLista').innerHTML = itens.map(({ c, t }) => {
      const T = TIPOS[t], ok = c[T.env] === ano(), n = anos(c[T.campo]);
      return `<div class="it"><div class="t"><b>${T.ic} ${esc2(c.name || 'Sem nome')}</b><small>Aniversário de ${T.nome}${n > 0 ? ' · ' + n + ' ano' + (n === 1 ? '' : 's') : ''}</small></div>
        ${ok ? '<span class="enviado">✓ Enviado</span>' : `<a class="go" href="${esc2(openLink(c.num, texto(t, c)))}" data-pard="${t}:${esc2(c.id)}">Enviar</a>`}</div>`;
    }).join('');
    prox.sort((a, b) => a.i - b.i);
    document.getElementById('parDatasProx').innerHTML = prox.length ? '<p class="small"><b>Próximos 7 dias</b></p>' + prox.map(({ c, t, i }) => `<div class="it"><div class="t"><b>${TIPOS[t].ic} ${esc2(c.name || 'Sem nome')}</b><small>${TIPOS[t].nome} · ${dm(c[TIPOS[t].campo])} · ${i === 1 ? 'amanhã' : 'em ' + i + ' dias'}</small></div></div>`).join('') : '';
    card.classList.toggle('hide', !itens.length && !prox.length);
    ['cas', 'bat'].forEach(t => { const ta = document.getElementById(t === 'cas' ? 'parMsgCas' : 'parMsgBat'); if (ta && document.activeElement !== ta) ta.value = TIPOS[t].msg(); });
    // Afastados: lembrete gentil para cuidar de quem se afastou, com o modelo "Sentimos sua falta"
    const af = document.getElementById('afastCard'); if (!af) return;
    const n = S.contacts.filter(c => ativo(c) && c.group === 'sumidos').length;
    const temCamp = (S.campaigns || []).some(x => !x.descartada && !x.ended && String(x.tpl || '').startsWith('pa-saudade'));
    const dispensado = S.afastDismiss && (Date.now() - new Date(S.afastDismiss + 'T00:00:00')) < 30 * 86400000;
    af.classList.toggle('hide', !n || temCamp || !!dispensado);
    af.innerHTML = n ? `<div class="it"><div class="t"><b>🤍 ${n} paroquiano(s) afastado(s)</b><small>Um carinho, sem cobrança, pode trazer alguém de volta para a comunidade.</small></div>
      <button class="primary so-dono" data-modelo="pa-saudade">Criar "Sentimos sua falta"</button><button class="x" title="Agora não" data-afastx="1">✕</button></div>` : '';
  };

  // Datas: 💍 e 🕊️ em Contatos (dia/mês, com o ano se quiser)
  function pedirData(c, t) {
    const T = TIPOS[t], atual = c[T.campo] || '';
    const ini = atual ? dm(atual) + (/^\d{4}-/.test(atual) ? '/' + atual.slice(0, 4) : '') : '';
    const v = prompt(`Data do ${T.nome} de ${c.name || 'paroquiano'} (dia/mês ou dia/mês/ano, ex.: 25/12 ou 25/12/1998). Deixe vazio para apagar.`, ini);
    if (v === null) return;
    if (!v.trim()) { delete c[T.campo]; save(); renderAll(); return; }
    const m = v.trim().match(/^(\d{1,2})\D+(\d{1,2})(?:\D+(\d{2,4}))?$/);
    if (!m || +m[1] < 1 || +m[1] > 31 || +m[2] < 1 || +m[2] > 12) { alert('Use dia/mês ou dia/mês/ano, por exemplo 25/12 ou 25/12/1998.'); return; }
    let y = m[3] ? +m[3] : 0; if (y && y < 100) y += y > (new Date().getFullYear() % 100) ? 1900 : 2000;
    if (y && (y < 1900 || y > new Date().getFullYear())) { alert('Confira o ano.'); return; }
    const mmdd = String(m[2]).padStart(2, '0') + '-' + String(m[1]).padStart(2, '0');
    c[T.campo] = (y ? y : '-') + '-' + mmdd;
    save(); renderAll();
  }
  document.addEventListener('click', e => {
    if (!eh()) return;
    const cb = e.target.closest('[data-cas],[data-bat]');
    if (cb) { const id = cb.dataset.cas || cb.dataset.bat; const c = S.contacts.find(x => x.id === id); if (c) pedirData(c, cb.dataset.cas ? 'cas' : 'bat'); return; }
    const pd = e.target.closest('[data-pard]');
    if (pd) {
      const [t, id] = pd.dataset.pard.split(':'); const c = S.contacts.find(x => x.id === id);
      if (c && TIPOS[t]) { c[TIPOS[t].env] = ano(); c.lastOpen = today(); save(); if (window.CA_log) window.CA_log('parabens', { nome: c.name || '', num: c.num, tipo: TIPOS[t].nome }); setTimeout(renderAll, 400); }
      return;
    }
    if (e.target.closest('[data-afastx]')) { S.afastDismiss = today(); save(); window.CA_parRender(); }
  });
})();
