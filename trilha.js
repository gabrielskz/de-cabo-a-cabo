// Trilha: a ordem única do curso. Mistura aulas, chamados, laboratório e provas no momento certo
// e decide qual é o próximo passo. Para mudar quando algo aparece, edite DEPOIS.
'use strict';
const TIPO = { aula: 'Aula', chamado: 'Chamado', lab: 'Laboratório real', prova: 'Prova', revisao: 'Revisão', erros: 'Caderno de erros' };
// módulo concluído -> atividades que entram logo em seguida
const DEPOIS = {
  m09: [['chamado', 'c1', ['apipa'], 'Você acabou de ver DHCP. Use isso no seu primeiro atendimento.']],
  m12: [['chamado', 'c2', ['dns', 'gw', 'masc', 'porta', 'link'], 'Agora você tem um método de diagnóstico. Hora de usar em cinco casos.']],
  m14: [['chamado', 'c3', ['rogue'], 'Um caso que a proteção que você acabou de ver teria evitado.']],
  m16: [['lab', 'l3', ['p9'], 'VLANs, roteamento e redundância juntos, em uma rede que você monta. Esta etapa não depende das etapas 1 a 8.']],
  m18: [['lab', 'l1', ['p1', 'p2', 'p3'], 'Você já entende o Active Directory. Agora construa um no seu PC.'], ['lab', 'l2', ['p4', 'p5', 'p6'], 'O domínio existe. Falta colocar pessoas, computadores e regras.'], ['chamado', 'c4', ['hora'], 'Login de domínio na prática, com um usuário que não consegue entrar.']],
  m20: [['lab', 'l4', ['p7'], 'Os comandos da aula, em um servidor Linux seu.']],
  m21: [['chamado', 'c5', ['dup'], 'Último atendimento antes da prova do nível.']],
  m23: [['chamado', 'c6', ['hosts'], 'Reconheça um ataque a partir da reclamação de um usuário.']],
  m24: [['lab', 'l5', ['p8'], 'As regras do simulador, agora em um firewall de verdade.']],
  m25: [['chamado', 'c7', ['mtu'], 'Um problema clássico de VPN, o tema da aula.'], ['lab', 'l6', ['p10'], 'Veja DNS, TLS e bloqueios passando pela sua própria rede.']],
  m28: [['lab', 'l7', ['p11'], 'Ataque o seu laboratório e encontre os rastros.']],
  m29: [['lab', 'l8', ['p12'], 'Quebre tudo e recupere, antes do projeto final.']]
};
const TRILHA = [];
const passo = p => TRILHA.push(p);
for (const m of MODS) {
  passo({ k: 'aula', id: m.id, lv: m.lv, dep: m.n - 1, t: m.t, sub: m.sub, tempo: hs(m), href: () => m.id, feito: () => feito(m.id) });
  for (const [k, id, l, pq] of DEPOIS[m.id] || []) {
    const ch = k === 'chamado', pre = ch ? 'T-' : 'R-', its = l.map(x => (ch ? TICKETS : PRATICA).find(y => y.id === x));
    const falta = () => its.find(x => !get(pre + x.id)) || its[0], n = its.length;
    passo({
      k, id, lv: m.lv, dep: m.n, itens: l, sub: pq, tempo: ch ? (n > 1 ? n + ' chamados' : '1 chamado') : (n > 1 ? n + ' etapas' : '1 etapa'),
      t: ch ? (n > 1 ? 'Cinco usuários esperando você' : its[0].t) : n > 1 ? `Etapas ${l[0].slice(1)} a ${l[n - 1].slice(1)}: ${id === 'l1' ? 'criar o domínio' : 'usuários, cliente e GPOs'}` : 'Etapa ' + its[0].t.replace('. ', ': '),
      href: () => ch ? 'chamado-' + (TICKETS.indexOf(falta()) + 1) : 'etapa-' + falta().id,
      feito: () => its.every(x => get(pre + x.id)), parte: () => n > 1 ? [its.filter(x => get(pre + x.id)).length, n] : null
    });
  }
  if (!MODS[m.n] || MODS[m.n].lv !== m.lv) passo({ k: 'prova', id: 'n' + m.lv, lv: m.lv, dep: m.n, t: `Prova do nível ${m.lv}: ${NIV[m.lv - 1].nome}`, sub: 'Vinte questões sem consulta. Com 80% você segue tranquilo para o que vem depois.', tempo: '20 questões' });
}
passo({ k: 'prova', id: 'final', lv: 4, dep: 30, t: 'Prova final', sub: 'Cinquenta questões de todos os níveis. A meta é 80%.', tempo: '50 questões' });
TRILHA.forEach(p => { if (p.k === 'prova') { p.href = () => 'prova-' + p.id; p.feito = () => get('X-' + p.id, 0) >= .8; } });

const pulado = p => !!get('K-' + p.id) && !p.feito();
const nErros = () => TODAS.filter(q => get('E-' + q.id)).length;
// passos que não têm lugar fixo: aparecem quando são necessários
function extraRev() { const v = vencidos().length; return v && get('K-rev') !== hoje() ? { k: 'revisao', id: 'rev', t: v === 1 ? '1 cartão para revisar' : v + ' cartões para revisar', sub: 'Reveja antes da aula nova, para não esquecer o que já aprendeu. Depois, a trilha continua.', tempo: 'hoje', href: () => 'revisao', feito: () => false } : null; }
function extraErr() { const e = nErros(); return e && get('K-er') !== hoje() ? { k: 'erros', id: 'er', t: e === 1 ? 'Corrigir 1 questão que você errou' : `Corrigir ${e} questões que você errou`, sub: 'São questões que você já errou. Acerte agora e chegue à prova preparado.', tempo: 'antes da prova', href: () => 'prova-erros', feito: () => false } : null; }
function fila(max = 4) {
  let r = TRILHA.filter(p => !p.feito() && !pulado(p)); if (!r.length) r = TRILHA.filter(p => !p.feito());
  const f = [], rv = extraRev(); if (rv) f.push(rv);
  r.slice(0, max).forEach((p, i) => { if (p.k === 'prova' && !i) { const e = extraErr(); if (e) f.push(e); } f.push(p); });
  return f.slice(0, max);
}
const rotulo = p => p.k === 'aula' ? 'Aula ' + POR[p.id].n : TIPO[p.k];
const situ = p => { const x = p.parte?.(); if (x && x[0]) return `${x[0]} de ${x[1]} ${p.k === 'lab' ? 'feitas' : 'feitos'}`; if (p.k === 'prova' && get('X-' + p.id) !== undefined) return `sua melhor nota: ${Math.round(get('X-' + p.id) * 100)}%`; return p.tempo; };
const VERBO = { aula: 'Abrir a aula', chamado: 'Atender', lab: 'Abrir a etapa', prova: 'Fazer a prova', revisao: 'Revisar agora', erros: 'Corrigir agora' };
const verbo = p => p.k === 'prova' && get('X-' + p.id) !== undefined ? 'Refazer a prova' : p.k === 'aula' && p.id === 'm01' ? 'Começar' : VERBO[p.k];
const pula = p => p.k === 'aula' || pulado(p) ? '' : `<button type="button" class="btn" data-pula="${p.id}">${/rev|er/.test(p.id) ? 'Hoje não' : 'Deixar para depois'}</button>`;
const quando = (k, id) => { const p = TRILHA.find(x => x.k === k && (x.itens ? x.itens.includes(id) : x.id === id)); return p ? `Na trilha, depois da aula ${p.dep}` : ''; };
const AQUI = { aula: 'Para concluir, acerte 70% das questões desta aula.', chamado: 'Para concluir, encontre a causa certa.', lab: 'Para concluir, marque a etapa como feita.', prova: 'Para concluir, entregue a prova com 80% ou mais.', revisao: 'Responda aos cartões do dia.', erros: 'Acerte as questões guardadas.' };

function cartao(p, aqui) {
  if (!p) return '<div class="px"><div><small>Trilha concluída</small><strong>Você terminou todos os passos</strong><p>Volte para a revisão quando houver cartões do dia.</p></div></div>';
  return `<div class="px"><div><small>${aqui ? 'Passo atual' : 'Próximo passo'} · ${rotulo(p)}${p.parte?.()?.[0] ? ' · ' + situ(p) : ''}</small><strong>${esc(p.t)}</strong><p>${esc(aqui ? AQUI[p.k] : p.sub)}</p></div><div class="row">${aqui ? '' : `<a class="btn p" href="#${p.href()}">${verbo(p)}</a>`}${pula(p)}</div></div>`;
}
// Atualiza todo lugar que mostra o próximo passo: barra do topo, fim das atividades e contador da revisão.
function pintaTrilha() {
  const h = location.hash.slice(1) || 'inicio', p = fila(1)[0], aqui = !!p && p.href() === h;
  const poe = (e, x) => { if (e && e._x !== x) { e._x = x; e.innerHTML = x; } };
  $$('[data-prox]').forEach(e => poe(e, e.dataset.prox === 'b' ? (!p ? '<a class="btn p" href="#inicio">Ver a trilha</a>' : aqui ? '<button type="button" class="btn p" data-qs>Responder às questões para concluir</button>' : `<a class="btn p" href="#${p.href()}">Próximo passo: ${esc(p.t)}</a>`) : cartao(p, aqui)));
  const b = $('#agora'); b.hidden = !p || !!$('.hero .px');
  if (p) poe(b, `<div class="w">${aqui ? `<span>Passo atual: <b>${esc(p.t)}</b></span>` : `<a href="#${p.href()}">Próximo passo: <b>${esc(p.t)}</b></a>`}</div>`);
  const v = vencidos().length; poe($('#nrev'), v ? `<i aria-label="${v} para hoje">${v}</i>` : '');
}
document.addEventListener('click', e => {
  const q = e.target.closest('[data-qs]'); if (q) { $('#p-questoes')?.scrollIntoView(); return; }
  const b = e.target.closest('[data-pula]'); if (!b) return; const id = b.dataset.pula;
  set('K-' + id, /^(rev|er)$/.test(id) ? hoje() : 1);
  const p = fila(1)[0], h = location.hash.slice(1) || 'inicio'; if (h === 'inicio' || /^nivel-/.test(h) || !p) rota(false); else location.hash = p.href();
});

function trilhaNivel(l) {
  const ps = TRILHA.filter(p => p.lv === l.n), n = ps.filter(p => p.feito()).length, at = fila(9).find(p => TRILHA.includes(p));
  return `<div class="niv n${l.n}" id="nivel-${l.n}"><div><h3>${l.nome}</h3><p class="mut">${l.desc}</p><p class="sm" data-prev="${l.n}"></p></div><details ${at?.lv === l.n || location.hash === '#nivel-' + l.n ? 'open' : ''}><summary>${n} de ${ps.length} passos feitos</summary><ol>${ps.map(p => `<li${p === at ? ' class="at" aria-current="step"' : ''}><a href="#${p.href()}"><span class="nn">${p.feito() ? '✓' : p.k === 'aula' ? POR[p.id].n : ''}</span><span>${p.k === 'aula' ? '' : `<span class="tg">${TIPO[p.k]}</span> `}<strong>${esc(p.t)}</strong><br><small>${esc(p.sub)}</small></span><small>${p.feito() ? 'Feito' : p === at ? 'Você está aqui' : pulado(p) ? 'Ficou para depois' : situ(p)}</small></a></li>`).join('')}</ol></details></div>`;
}
function treino() {
  const c = (h, n, t, d, s) => `<a class="tile n${n}" href="#${h}"><span class="st">${s}</span><h3>${t}</h3><p>${d}</p></a>`;
  app.innerHTML = `<section class="sec"><div class="w"><h1>Treino livre</h1><p style="max-width:62ch;margin:10px 0 24px">Você não precisa vir aqui para completar o curso: a trilha traz cada atividade na hora certa. Use esta página para repetir ou adiantar algo.</p><div class="tiles">${c('simuladores', 1, 'Simuladores', 'Os mesmos das aulas, sem precisar procurar em qual estavam.', '')}${c('chamados', 2, 'Chamados', 'Casos de usuários para diagnosticar no terminal.', `${TICKETS.filter(t => get('T-' + t.id)).length} de ${TICKETS.length} resolvidos`)}${c('laboratorio', 3, 'Laboratório real', 'O passo a passo para montar a Empresa XYZ no seu PC.', `${PRATICA.filter(t => get('R-' + t.id)).length} de ${PRATICA.length} etapas feitas`)}${c('provas', 4, 'Provas', 'Refaça uma prova com outras questões sorteadas.', '')}${c('prova-erros', 2, 'Caderno de erros', 'Tudo o que você errou e ainda não corrigiu.', nErros() + ' guardadas')}</div></div></section>`;
}

addEventListener('hashchange', () => rota());
rota();
