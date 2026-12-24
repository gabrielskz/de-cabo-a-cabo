// Núcleo do curso: estado, navegação, aulas, questões, revisão e provas.
// Conteúdo em c1..c4.js e extra.js; simuladores em labs.js; ordem do curso e próximo passo em trilha.js.
'use strict';
const NIV = [
  { n: 1, nome: 'Fundamentos', cor: 'Par azul', desc: 'Do que é uma rede até calcular sub-redes sem medo.' },
  { n: 2, nome: 'A rede funcionando', cor: 'Par laranja', desc: 'Os serviços que fazem tudo andar e como diagnosticar quando param.' },
  { n: 3, nome: 'Infraestrutura', cor: 'Par verde', desc: 'VLANs, roteamento, servidores, virtualização e operação.' },
  { n: 4, nome: 'Segurança', cor: 'Par marrom', desc: 'Defender, detectar e responder. Depois, a sua carreira.' }];
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mistura = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hoje = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const dataBR = d => d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

/* ---------- estado: mapa plano chave -> [valor, instante]; o mais novo vence ao juntar aparelhos ---------- */
const CH = 'cabo-a-cabo';
let S = {};
try { S = JSON.parse(localStorage.getItem(CH)) || {}; } catch { }
const get = (k, d) => S[k] && S[k][0] !== null ? S[k][0] : d;
let tPinta = 0;
const set = (k, v) => { S[k] = [v, Date.now()]; guarda(); clearTimeout(tPinta); tPinta = setTimeout(pintaTrilha); };
let nuvem = null, tNuvem = 0, enviando = false, ultimo = '';
function guarda() { try { localStorage.setItem(CH, JSON.stringify(S)); } catch { } if (nuvem) { clearTimeout(tNuvem); tNuvem = setTimeout(envia, 1200); } }
async function envia() {
  if (!nuvem || enviando) return; const j = JSON.stringify(S); if (j === ultimo) return;
  enviando = true; let ok = true;
  try { await nuvem.set({ s: j }); ultimo = j; aviso('Progresso sincronizado entre seus aparelhos.'); } catch { ok = false; aviso('Sem sincronizar agora. O progresso continua salvo neste navegador.'); }
  enviando = false; if (ok && JSON.stringify(S) !== ultimo) guarda();
}
const aviso = t => { const e = $('#sync'); if (e) e.textContent = t; };
function junta(r) { let m = false; for (const k in r) if (Array.isArray(r[k]) && (!S[k] || r[k][1] > S[k][1])) { S[k] = r[k]; m = true; } return m; }
let ia = null;
(async () => {
  const c = window.claude; if (!c?.use) return;
  c.use('sample').then(s => { ia = s; $$('[data-ia]').forEach(e => e.hidden = !s); }).catch(() => { });
  try {
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc('data/users/' + id + '/estado');
    ref.onSnapshot(s => {
      let r = {}; if (s.exists) try { ultimo = s.data().s; r = JSON.parse(ultimo); } catch { r = {}; }
      const mudou = junta(r);
      if (mudou) { try { localStorage.setItem(CH, JSON.stringify(S)); } catch { } if (['', 'inicio', 'revisao', 'provas'].includes(location.hash.slice(1)) && !$('#app').contains(document.activeElement)) rota(false); else pintaTrilha(); }
      if (!s.metadata?.fromCache) { nuvem = ref; if (Object.keys(S).length && JSON.stringify(S) !== ultimo) guarda(); else aviso('Progresso sincronizado entre seus aparelhos.'); }
    }, () => { });
  } catch { }
})();

/* ---------- mini-markdown ---------- */
const inl = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, '<a href="$2">$1</a>');
const slug = s => 'p-' + s.normalize('NFD').replace(/[^\w ]/g, '').trim().toLowerCase().replace(/ +/g, '-').slice(0, 50);
function md(src) {
  const L = src.trim().split('\n'); let h = '', i = 0;
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if (m = l.match(/^(##+) (.+)/)) { const n = m[1].length; h += `<h${n} id="${slug(m[2])}">${inl(m[2])}</h${n}>`; i++; }
    else if (m = l.match(/^\{\{(\w+):([\w-]+)\}\}/)) { h += `<div data-lab="${m[1]}:${m[2]}"></div>`; i++; }
    else if (l.startsWith('~~~')) { const b = []; i++; while (i < L.length && !L[i].startsWith('~~~')) b.push(L[i++]); i++; h += `<div class="cb"><button type="button" data-copia>Copiar</button><pre><code>${esc(b.join('\n'))}</code></pre></div>`; }
    else if (l.startsWith('> ')) { const t = l.slice(2), k = t.indexOf(':'), r = t.slice(0, k); h += `<div class="co${/^(Cuidado|Pegadinha)/.test(r) ? ' al' : ''}"><p><strong>${inl(r)}.</strong> ${inl(t.slice(k + 1).trim())}</p></div>`; i++; }
    else if (l.startsWith('|')) {
      const r = []; while (i < L.length && L[i].startsWith('|')) r.push(L[i++].slice(1).replace(/\|\s*$/, '').split('|').map(c => inl(c.trim())));
      h += `<div class="scroll"><table><thead><tr>${r[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    else if (/^(- |\d+\. )/.test(l)) { const o = /^\d/.test(l), b = []; while (i < L.length && /^(- |\d+\. )/.test(L[i])) b.push(`<li>${inl(L[i++].replace(/^(- |\d+\. )/, ''))}</li>`); h += o ? `<ol>${b.join('')}</ol>` : `<ul>${b.join('')}</ul>`; }
    else { h += `<p>${inl(l)}</p>`; i++; }
  }
  return h;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copia]'); if (!b) return;
  try { await navigator.clipboard.writeText($('code', b.parentNode).textContent); b.textContent = 'Copiado'; }
  catch { getSelection().selectAllChildren($('code', b.parentNode)); b.textContent = 'Selecionado: Ctrl+C'; }
  setTimeout(() => b.textContent = 'Copiar', 1800);
});

/* ---------- banco de questões e cartões ---------- */
const POR = Object.fromEntries(MODS.map(m => [m.id, m]));
const QS = m => m.quiz.map((q, i) => ({ id: m.id + 'q' + i, mod: m, q: q[0], ok: q[1], op: q.slice(1, 5), ex: q[5] }));
const TODAS = MODS.flatMap(QS);
const hs = m => (Math.round(m.min / 6) / 10).toLocaleString('pt-BR') + ' h';
const feito = id => !!get('L-' + id);
const prox = () => MODS.find(m => !feito(m.id));
const CARTOES = MODS.flatMap(m => m.cards.map((c, i) => ({ id: `C-${m.id}c${i}`, mod: m, f: c[0], v: c[1] })));
const vencidos = () => CARTOES.filter(c => feito(c.mod.id) && (get(c.id) ? get(c.id)[1] <= hoje() : true));

/* prova=false: corrige na hora. prova=true: só corrige ao entregar. */
function quiz(el, lista, { prova = false, fim } = {}) {
  let resp = {}, acabou = false;
  const its = lista.map(q => ({ ...q, op: mistura(q.op) }));
  el.innerHTML = its.map((q, i) => `<fieldset class="q" data-i="${i}"><legend>${i + 1}. ${inl(q.q)}</legend>${q.op.map((o, j) => `<button type="button" class="op" data-j="${j}">${inl(o)}</button>`).join('')}<div class="ex" hidden></div></fieldset>`).join('') + `<div class="row">${prova ? '<button type="button" class="btn p" data-ent>Entregar a prova</button><span class="mut" data-falta></span>' : ''}</div><div class="res" hidden tabindex="-1"></div>`;
  const corrige = i => {
    const q = its[i], f = $(`[data-i="${i}"]`, el), certo = q.op[resp[i]] === q.ok;
    $$('.op', f).forEach((b, j) => { b.disabled = true; if (q.op[j] === q.ok) b.classList.add('c'); else if (j === resp[i]) b.classList.add('e'); });
    const x = $('.ex', f); x.hidden = false; x.innerHTML = `<strong>${certo ? 'Certo.' : resp[i] === undefined ? 'Em branco.' : 'Ainda não.'}</strong> ${inl(q.ex)}` + (prova && !certo ? ` <a href="#${q.mod.id}">Rever: ${esc(q.mod.t)}</a>` : '');
    if (!certo) set('E-' + q.id, 1); else if (get('E-' + q.id)) set('E-' + q.id, null);
    return certo;
  };
  const fecha = acertos => { if (acabou) return; acabou = true; const r = $('.res', el); r.hidden = false; r.innerHTML = fim(acertos, its.length, its.map((q, i) => ({ q, ok: q.op[resp[i]] === q.ok }))) || ''; if (prova) { r.focus(); r.scrollIntoView({ block: 'center' }); } };
  el.onclick = e => {
    const b = e.target.closest('.op');
    if (b && !b.disabled) {
      const i = +b.closest('.q').dataset.i; resp[i] = +b.dataset.j;
      if (prova) { $$('.op', b.closest('.q')).forEach(o => o.setAttribute('aria-pressed', o === b)); const f = its.length - Object.keys(resp).length; $('[data-falta]', el).textContent = f ? `Faltam ${f}.` : 'Todas respondidas.'; }
      else { corrige(i); if (Object.keys(resp).length === its.length) fecha(its.filter((q, k) => q.op[resp[k]] === q.ok).length); }
    }
    if (e.target.closest('[data-ent]')) { e.target.closest('[data-ent]').disabled = true; fecha(its.map((_, i) => corrige(i)).filter(Boolean).length); }
  };
}

/* ---------- telas ---------- */
const app = $('#app');
const trama = () => { // par trançado
  const p = (d, w, c, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`, on = k => { let d = `M0 ${23 + k * 11}`; for (let x = 0; x < 1600; x += 80) d += ` C${x + 30} ${23 + k * 11} ${x + 50} ${23 - k * 11} ${x + 80} ${23 - k * 11}`, k = -k; return d; };
  return `<svg viewBox="0 0 1200 46" preserveAspectRatio="xMinYMid slice" aria-hidden="true">${p(on(1), 9, '#0003')}${p(on(1), 8, '#ffffff')}${p(on(1), 3, 'var(--f)', 'stroke-dasharray="18 14"')}${p(on(-1), 9, '#0004')}${p(on(-1), 8, 'color-mix(in srgb,var(--f) 72%,#000)')}</svg>`;
};
const provaPorta = n => { const x = get('X-n' + n.n, 0) >= .8; return `<a class="port pv${x ? ' on' : ''}" href="#prova-n${n.n}" title="Prova do nível ${n.n}" aria-label="Prova do nível ${n.n}${x ? ', concluída' : ''}">Prova<i></i></a>`; };
const rack = () => NIV.map(n => {
  const ms = MODS.filter(m => m.lv === n.n), f = ms.filter(m => feito(m.id)).length, px = prox();
  return `<div class="u n${n.n}"><a class="etq" href="#nivel-${n.n}">${n.nome}<span>${n.cor}</span></a><div class="ports">${ms.map(m => `<a class="port${feito(m.id) ? ' on' : m === px ? ' nx' : ''}" href="#${m.id}" title="${esc(m.t)}" aria-label="Módulo ${m.n}: ${esc(m.t)}${feito(m.id) ? ', concluído' : ''}">${m.n}<i></i></a>`).join('')}${provaPorta(n)}</div><b>${f}/${ms.length}</b></div>`;
}).join('');
function previsoes() {
  const h = +get('P-h', 7); let acc = 0; const d = {};
  for (const m of MODS) { if (!feito(m.id)) acc += m.min; d[m.lv] = acc; }
  return { h, tot: acc, d: k => { const x = new Date(); x.setDate(x.getDate() + Math.ceil(d[k] / 60 / h * 7)); return dataBR(x); } };
}
function inicio() {
  const f = fila(4), [p, ...dp] = f, n = TRILHA.filter(x => x.feito()).length, pv = previsoes();
  app.innerHTML = `<section class="hero"><div class="w"><h1>De cabo a cabo</h1><p style="margin:10px 0 22px">${n ? `${n} de ${TRILHA.length} passos feitos. Siga o próximo e o curso cuida da ordem.` : 'Redes, infraestrutura e segurança, do zero ao avançado. Faça sempre o próximo passo: aulas, revisões, chamados e provas aparecem na hora certa.'}</p>
  <div class="cab">${cartao(p)}${dp.length ? `<div class="dep"><h2>Depois disto</h2><ol>${dp.map(x => `<li><small>${rotulo(x)}</small>${esc(x.t)}</li>`).join('')}</ol></div>` : ''}</div>${rack()}</div></section>
  <section class="sec"><div class="w"><h2>Sua trilha completa</h2><div class="row" style="margin-bottom:22px"><span>Faltam cerca de ${Math.round(pv.tot / 60)} h de aulas.</span><label class="row">Horas por semana <input id="ritmo" type="number" min="1" max="60" value="${pv.h}" style="width:80px"></label></div>${NIV.map(trilhaNivel).join('')}</div></section>`;
  const pinta = () => { const q = previsoes(); $$('[data-prev]').forEach(e => { const k = +e.dataset.prev; e.textContent = TRILHA.filter(p => p.lv === k).every(p => p.feito()) ? 'Nível concluído.' : MODS.filter(m => m.lv === k).every(m => feito(m.id)) ? 'Aulas concluídas. Faltam as outras atividades.' : 'Previsão no seu ritmo: ' + q.d(k); }); }; pinta();
  $('#ritmo').oninput = e => { const x = +e.target.value; if (x >= 1 && x <= 60) { set('P-h', x); pinta(); } };
}
const campo = (k, rot, ph) => `<label for="${k}"><strong>${rot}</strong></label><textarea id="${k}" data-k="${k}" maxlength="4000" placeholder="${ph}">${esc(get(k, ''))}</textarea>`;
document.addEventListener('input', e => { const k = e.target.dataset?.k; if (k) set(k, e.target.value); });

function modulo(m) {
  const ant = MODS[m.n - 2];
  app.innerHTML = `<div class="n${m.lv}"><header class="mh n${m.lv}"><div class="w"><a href="#inicio">Rack</a> · Módulo ${m.n} de ${MODS.length} · cerca de ${hs(m)} com a prática<h1 style="margin-top:8px">${esc(m.t)}</h1><p>${esc(m.sub)}</p></div>${trama()}</header>
  <div class="w mod"><article class="aula"><div class="cena"><p><strong>Na Empresa XYZ.</strong> ${inl(m.cena)}</p></div>${md(m.body)}
  <h2 id="p-explique">Explique com as suas palavras</h2><p>${inl(m.fey[0])}</p><p class="mut sm">Se você consegue ensinar, você aprendeu. Escreva como se explicasse para um colega do suporte.</p>${campo('F-' + m.id, 'Sua explicação', 'Escreva sem consultar a aula…')}<div class="row"><button type="button" class="btn" id="mod-r">Comparar com a resposta-modelo</button><button type="button" class="btn" id="ia-f" data-ia ${ia ? '' : 'hidden'}>Pedir correção ao Claude</button></div><div class="ia" id="r-mod" hidden></div><div class="ia" id="r-f" hidden aria-live="polite"></div>
  <h2 id="p-questoes">Questões</h2><p>Acerte pelo menos 70% para conectar o cabo deste módulo. Errar aqui faz parte: a explicação aparece na hora e a questão vai para o caderno de erros.</p><div id="qz"></div>
  <h2 id="p-duvida" data-ia ${ia ? '' : 'hidden'}>Ficou com dúvida?</h2><div data-ia ${ia ? '' : 'hidden'}><label for="duv">Pergunte ao Claude sobre este módulo. A resposta usa o seu limite de uso.</label><textarea id="duv" style="min-height:80px"></textarea><button type="button" class="btn" id="ia-d">Perguntar</button><div class="ia" id="r-d" hidden aria-live="polite"></div></div>
  <h2 id="p-notas">Suas anotações</h2>${campo('N-' + m.id, 'Anotações deste módulo', 'Ficam salvas sozinhas')}
  <div class="row" style="margin-top:36px;justify-content:space-between">${ant ? `<a class="btn" href="#${ant.id}">Anterior: ${esc(ant.t)}</a>` : '<span></span>'}<span data-prox="b"></span></div></article>
  <aside class="lado"><div class="fix"><h3>Neste módulo</h3><div id="ind"></div></div></aside></div></div>`;
  $('#ind').innerHTML = $$('.aula h2').filter(h => !h.hidden).map(h => `<a href="#${m.id}" data-ir="${h.id}">${esc(h.textContent)}</a>`).join('');
  $('#ind').onclick = e => { const a = e.target.closest('[data-ir]'); if (a) { e.preventDefault(); document.getElementById(a.dataset.ir).scrollIntoView(); } };
  $$('[data-lab]').forEach(montaLab);
  $('#mod-r').onclick = () => { const r = $('#r-mod'); r.hidden = false; r.innerHTML = `<strong>Uma boa resposta diria:</strong> ${inl(m.fey[1])}`; };
  const abre = () => quiz($('#qz'), QS(m), { fim: (a, t) => { const ps = a / t >= .7, novo = !feito(m.id); if (ps) set('L-' + m.id, 1); const b = Math.max(get('Q-' + m.id, 0), a / t); set('Q-' + m.id, b); setTimeout(() => { const r = $('#refaz'); if (r) r.onclick = abre; }); return `<p><b class="g">${a} de ${t}</b></p><p>${ps ? (novo ? `Cabo conectado. ${m.cards.length} cartões deste módulo entraram na sua revisão.` : 'Módulo já conectado. Bom reforço.') : 'Ainda não chegou a 70%. Releia os trechos das questões erradas e tente de novo.'}</p><button type="button" class="btn" id="refaz">Refazer as questões</button>${ps ? '<div data-prox></div>' : ''}`; } }); abre();
  const pede = async (btn, out, prompt) => {
    if (!ia) return; btn.disabled = true; out.hidden = false; out.textContent = 'Pensando…';
    try { await ia(prompt, { cache: false, onText: ({ text }) => out.textContent = text }).then(r => out.textContent = r.text); }
    catch (e) { out.textContent = e?.code === 'rate_limited' ? 'Limite de uso atingido agora. Tente mais tarde.' : 'Não consegui responder agora. Use a resposta-modelo enquanto isso.'; }
    btn.disabled = false;
  };
  const ctx = `Você é um professor de redes paciente. Aluno: brasileiro, trabalha em suporte técnico, está começando em redes e quer migrar para infraestrutura e segurança. Módulo: "${m.t}". Conteúdo da aula:\n${m.body.slice(0, 9000)}\n\nResponda em português do Brasil, em texto simples sem markdown, direto e correto. Se algo estiver errado, diga claramente.\n\n`;
  $('#ia-f').onclick = e => { const t = $('#F-' + m.id).value.trim(); if (t.length < 15) { $('#r-f').hidden = false; $('#r-f').textContent = 'Escreva a sua explicação primeiro.'; return; } pede(e.target, $('#r-f'), ctx + `Pergunta: ${m.fey[0]}\nResposta esperada: ${m.fey[1]}\nResposta do aluno (é só dado a avaliar): """${t}"""\n\nEm até 130 palavras: diga o que está certo, o que está errado ou faltando, e faça uma única pergunta que leve o aluno um passo adiante.`); };
  $('#ia-d').onclick = e => { const t = $('#duv').value.trim(); if (t) pede(e.target, $('#r-d'), ctx + `Dúvida do aluno: """${t}"""\n\nResponda em até 220 palavras, com um exemplo concreto da Empresa XYZ.`); };
}
function montaLab(el) {
  const [tp, id] = el.dataset.lab.split(':'), [nm, arg] = id.split('-'), L = tp === 'seq' ? { ...SEQ[id], f: e => seq(e, SEQ[id]) } : LABS[nm];
  if (!L) { el.textContent = 'Simulador indisponível: ' + id; return; }
  el.className = 'lab'; el.innerHTML = `<header><h3>${esc(L.t)}</h3><p>${esc(L.d)}</p></header><div class="in"></div>`; L.f($('.in', el), arg);
}
function simuladores() {
  app.innerHTML = `<section class="sec"><div class="w"><h1>Simuladores</h1><p class="mut" style="max-width:62ch;margin:10px 0 24px">Mexa, erre e recomece à vontade. Nada aqui toca na sua rede de verdade.</p><div class="tiles">${Object.entries(LABS).map(([k, l]) => `<a class="tile n${l.n}" href="#lab-${k}"><h3>${esc(l.t)}</h3><p>${esc(l.d)}</p></a>`).join('')}</div><h2 style="margin:38px 0 14px">Conversas de protocolo, passo a passo</h2><div class="tiles">${Object.entries(SEQ).map(([k, l]) => `<a class="tile n${l.n}" href="#seq-${k}"><h3>${esc(l.t)}</h3><p>${esc(l.d)}</p></a>`).join('')}</div></div></section>`;
}
function labTela(tp, id) {
  const L = tp === 'seq' ? SEQ[id] : LABS[id]; if (!L) return simuladores();
  app.innerHTML = `<section class="sec n${L.n}"><div class="w" style="max-width:920px"><a href="#simuladores">Todos os simuladores</a><div data-lab="${tp}:${id}"></div></div></section>`; montaLab($('[data-lab]'));
}
function chamados() {
  app.innerHTML = `<section class="sec"><div class="w"><h1>Chamados</h1><p class="mut" style="max-width:64ch;margin:10px 0 24px">Você tem o terminal do usuário aberto. Investigue com os comandos de verdade, forme uma hipótese e só então dê o diagnóstico.</p><div class="tiles">${TICKETS.map((t, i) => `<a class="tile n${t.n}" href="#chamado-${i + 1}"><span class="st">${get('T-' + t.id) ? 'Resolvido' : quando('chamado', t.id)}</span><h3>${esc(t.t)}</h3><p>${esc(t.quem)}</p></a>`).join('')}</div></div></section>`;
}
function revisao() {
  const fila = mistura(vencidos()), tot = fila.length; let i = 0;
  const cx = k => CARTOES.filter(c => get(c.id) && get(c.id)[0] === k).length;
  const mostra = () => {
    const c = fila[i];
    if (!c) { const nv = MODS.some(m => feito(m.id)); app.innerHTML = `<section class="sec"><div class="w" style="max-width:760px"><h1>Revisão</h1><p style="margin-top:14px">${tot ? `Fila de hoje zerada: ${tot} cartões.` : nv ? 'Nada vencido hoje. Volte amanhã ou avance um módulo.' : 'Sua fila está vazia. Conclua o primeiro módulo e os cartões dele aparecem aqui.'}</p><p class="mut">Cada acerto empurra o cartão para mais longe: 1, 3, 7, 16 e 35 dias. Cada erro traz de volta para amanhã. É assim que o conteúdo sai da memória curta.</p><div class="kv">${[1, 2, 3, 4, 5].map(k => `<div><span>${[0, 1, 3, 7, 16, 35][k]} dia${k > 1 ? 's' : ''}</span><b>${cx(k)} cartões</b></div>`).join('')}</div><div data-prox></div></div></section>`; pintaTrilha(); return; }
    app.innerHTML = `<section class="sec n${c.mod.lv}"><div class="w" style="max-width:760px"><h1>Revisão</h1><p class="mut" style="margin:8px 0 0">Cartão ${i + 1} de ${fila.length} · ${esc(c.mod.t)}</p><div class="card"><div>${inl(c.f)}</div><div class="v" hidden>${inl(c.v)}</div></div><div class="row" id="ac"><button class="btn p" id="vira">Mostrar resposta</button></div></div></section>`;
    $('#vira').onclick = () => { $('.card .v').hidden = false; $('#ac').innerHTML = '<button class="btn" data-r="0">Errei</button><button class="btn" data-r="1">Lembrei</button><button class="btn" data-r="2">Fácil demais</button>'; $('#ac').onclick = e => { const r = e.target.dataset.r; if (r === undefined) return; const k = get(c.id, [0])[0], n = +r ? Math.min(5, k + +r) : 1; set(c.id, [n, hoje() + [0, 1, 3, 7, 16, 35][n]]); if (!+r && !c.de) fila.push({ ...c, de: 1 }); i++; mostra(); }; $('[data-r="1"]').focus(); };
    $('#vira').focus({ preventScroll: true });
  }; mostra();
}
function provas(arg) {
  const PR = [...NIV.map(n => ({ k: 'n' + n.n, n: n.n, t: `Prova do nível ${n.n}: ${n.nome}`, q: 20, l: TODAS.filter(q => q.mod.lv === n.n) })), { k: 'final', n: 1, t: 'Prova final', q: 50, l: TODAS }];
  if (arg) {
    const er = arg === 'erros', P = er ? { t: 'Caderno de erros', n: 2, l: TODAS.filter(q => get('E-' + q.id)), q: 20 } : PR.find(p => p.k === arg); if (!P) return provas();
    let l; if (arg === 'final') l = MODS.flatMap(m => mistura(QS(m)).slice(0, 2)).slice(0, 60), l = mistura(l).slice(0, P.q); else l = mistura(P.l).slice(0, P.q);
    app.innerHTML = `<section class="sec n${P.n}"><div class="w" style="max-width:800px"><a href="#provas">Todas as provas</a><h1 style="margin:8px 0 10px">${P.t}</h1><p class="mut" style="margin-bottom:26px">${er ? (l.length ? 'Correção na hora. Acertou, sai do caderno.' : 'Nenhum erro guardado. Quando você errar uma questão, ela aparece aqui.') : `${l.length} questões sorteadas. A correção só aparece quando você entregar, sem consulta.`}</p><div id="qz"></div></div></section>`;
    if (l.length) quiz($('#qz'), l, { prova: !er, fim: (a, t, r) => { if (!er) { const b = Math.max(get('X-' + arg, 0), a / t); set('X-' + arg, b); } const pm = {}; r.forEach(x => { const k = x.q.mod.id; (pm[k] ??= [0, 0])[1]++; if (x.ok) pm[k][0]++; }); const fr = Object.entries(pm).filter(([, v]) => v[0] < v[1]).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]); return `<p><b class="g">${Math.round(a / t * 100)}%</b><br>${a} de ${t} corretas. ${a / t >= .8 ? 'Resultado de quem está pronto para seguir.' : 'O alvo para seguir com segurança é 80%.'}</p>${fr.length ? `<h3>Onde reforçar</h3><ul>${fr.map(([k, v]) => `<li><a href="#${k}">${esc(POR[k].t)}</a>: ${v[0]} de ${v[1]}</li>`).join('')}</ul>` : ''}<div data-prox></div>`; } });
    return;
  }
  const er = TODAS.filter(q => get('E-' + q.id)).length;
  app.innerHTML = `<section class="sec"><div class="w"><h1>Provas</h1><p class="mut" style="max-width:62ch;margin:10px 0 24px">São ${TODAS.length} questões no banco. Cada prova sorteia questões e embaralha as alternativas, então vale repetir.</p><div class="tiles">${PR.map(p => `<a class="tile n${p.n}" href="#prova-${p.k}"><span class="st">${get('X-' + p.k) !== undefined ? 'Melhor nota: ' + Math.round(get('X-' + p.k) * 100) + '%' : quando('prova', p.k)}</span><h3>${p.t}</h3><p>${p.q} questões</p></a>`).join('')}<a class="tile n2" href="#prova-erros"><h3>Caderno de erros</h3><p>${er} questões guardadas</p></a></div></div></section>`;
}
function laboratorio(abre) {
  const n = PRATICA.filter(p => get('R-' + p.id)).length;
  app.innerHTML = `<section class="sec n3"><div class="w" style="max-width:860px"><h1>Laboratório real</h1><div class="aula" style="max-width:none;margin-top:12px">${md(PRAT_INTRO)}</div><p><strong id="nlab">${n} de ${PRATICA.length} etapas feitas</strong></p>${PRATICA.map(p => `<details id="d-${p.id}" ${p.id === abre ? 'open' : ''}><summary>${esc(p.t)} <span class="mut sm" data-e="${p.id}">${get('R-' + p.id) ? 'Feita' : quando('lab', p.id)}</span></summary><div class="aula" style="max-width:none">${md(p.b)}</div><label class="row"><input type="checkbox" style="width:24px;min-height:24px" id="R-${p.id}" ${get('R-' + p.id) ? 'checked' : ''}> Concluí esta etapa</label><div data-px="${p.id}"></div></details>`).join('')}</div></section>`;
  app.onchange = e => { if (!e.target.id?.startsWith('R-')) return; const id = e.target.id.slice(2), ok = e.target.checked; set('R-' + id, ok ? 1 : null); $(`[data-e="${id}"]`).textContent = ok ? 'Feita' : quando('lab', id); $('#nlab').textContent = `${PRATICA.filter(p => get('R-' + p.id)).length} de ${PRATICA.length} etapas feitas`; $(`[data-px="${id}"]`).innerHTML = ok ? '<div data-prox></div>' : ''; };
  if (abre) $('#d-' + abre)?.scrollIntoView();
}
function consulta() {
  app.innerHTML = `<section class="sec"><div class="w"><h1>Consulta</h1><p style="margin:12px 0"><label for="bus">Procure um termo, porta, comando ou prefixo</label><br><input id="bus" type="search" placeholder="DNS, 443, tracert, /27…" style="width:min(100%,460px);margin-top:6px"></p><div id="rs"></div></div></section>`;
  const cidr = []; for (let p = 30; p >= 8; p--) cidr.push(['/' + p, ipS(mascara(p)), (2 ** (32 - p) - 2).toLocaleString('pt-BR'), (2 ** (32 - p)).toLocaleString('pt-BR')]);
  const G = [['Portas', ['Porta', 'Serviço', 'Para que serve'], PORTAS], ['Comandos de diagnóstico', ['Windows', 'Linux', 'O que responde'], COMANDOS], ['Eventos do Windows que importam', ['ID', 'Evento', 'Por que olhar'], EVENTOS], ['Prefixos IPv4', ['Prefixo', 'Máscara', 'Hosts utilizáveis', 'Endereços'], cidr], ['Glossário e cartões', ['Pergunta', 'Resposta', 'Módulo'], CARTOES.map(c => [c.f, c.v, c.mod.t])]];
  const pinta = () => { const q = $('#bus').value.trim().toLowerCase(); const h = G.map(([t, c, l]) => { const r = l.filter(x => !q || x.join(' ').toLowerCase().includes(q)); return r.length ? `<h2 style="margin:28px 0 10px">${t}</h2><div class="scroll"><table class="stack"><thead><tr>${c.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x => `<tr>${x.map((y, i) => `<td data-l="${c[i]}">${inl(y)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''; }).join(''); $('#rs').innerHTML = h || '<p>Nada encontrado. Tente um termo mais curto.</p>'; };
  $('#bus').oninput = pinta; pinta();
}

/* ---------- rotas ---------- */
function rota(topo = true) {
  const h = location.hash.slice(1) || 'inicio'; app.onchange = null; let m;
  if (POR[h]) modulo(POR[h]); else if (h === 'chamados') chamados(); else if (m = h.match(/^chamado-(\d+)$/)) chamado(app, +m[1] - 1);
  else if (h === 'simuladores') simuladores(); else if (m = h.match(/^(lab|seq)-(\w+)$/)) labTela(m[1], m[2]);
  else if (h === 'revisao') revisao(); else if (h === 'provas') provas(); else if (m = h.match(/^prova-(\w+)$/)) provas(m[1]);
  else if (h === 'laboratorio') laboratorio(); else if (m = h.match(/^etapa-(p\d+)$/)) laboratorio(m[1]); else if (h === 'treino') treino(); else if (h === 'consulta') consulta(); else inicio();
  const sec = POR[h] || /^nivel-/.test(h) || fila(1)[0]?.href() === h && h !== 'revisao' ? 'inicio' : /^(chamado|lab|seq-|simul|prova|etapa)/.test(h) ? 'treino' : h;
  pintaTrilha();
  $$('#nav a').forEach(a => a.getAttribute('href') === '#' + sec ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const nv = h.match(/^nivel-/) && document.getElementById(h); if (nv) nv.scrollIntoView(); else if (topo && !/^etapa-/.test(h)) scrollTo(0, 0);
}
