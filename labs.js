// Simuladores. Cada item de LABS desenha dentro do elemento recebido.
'use strict';
const ipS = n => [24, 16, 8, 0].map(s => (n >>> s) & 255).join('.');
const ipN = s => { const p = String(s).trim().split('.'); if (p.length !== 4 || p.some(x => !/^\d{1,3}$/.test(x) || +x > 255)) return null; return p.reduce((a, x) => (a * 256 + +x), 0) >>> 0; };
const mascara = p => p ? (0xffffffff << (32 - p)) >>> 0 : 0;
const rede = (ip, p) => (ip & mascara(p)) >>> 0, bcast = (ip, p) => (rede(ip, p) | ~mascara(p)) >>> 0;
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), um = a => a[rnd(0, a.length - 1)];
const el$ = (s, e) => e.querySelector(s), el$$ = (s, e) => [...e.querySelectorAll(s)];
const kv = o => `<div class="kv">${o.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;

/* ---------- conversas de protocolo ---------- */
function seq(e, s) {
  let i = 0; const N = s.c.length;
  e.innerHTML = `<div class="seq"><div class="cabs" style="grid-template-columns:repeat(${N},1fr)">${s.c.map(c => `<b>${esc(c)}</b>`).join('')}</div>${s.m.map(([a, b, t, , mal]) => { const l = Math.min(a, b), w = Math.abs(a - b), P = 100 / N; return `<div class="m${b < a ? ' l' : ''}${mal ? ' mal' : ''}${a === b ? ' eu' : ''}"><span>${esc(t)}</span><i style="margin-left:${l * P + P / 2}%;width:${w * P}%"></i></div>`; }).join('')}<div class="tx" aria-live="polite"></div></div><div class="row"><button type="button" class="btn" data-a>Voltar</button><button type="button" class="btn p" data-b>Próximo passo</button><span class="mut"></span></div>`;
  const p = () => { el$$('.m', e).forEach((m, k) => { m.classList.toggle('v', k <= i); m.classList.toggle('a', k === i); }); el$('.tx', e).innerHTML = inl(s.m[i][3]); el$('[data-a]', e).disabled = !i; el$('[data-b]', e).textContent = i === s.m.length - 1 ? 'Recomeçar' : 'Próximo passo'; el$('.row span', e).textContent = `${i + 1} de ${s.m.length}`; };
  el$('[data-a]', e).onclick = () => { if (i) i--; p(); }; el$('[data-b]', e).onclick = () => { i = (i + 1) % s.m.length; p(); }; p();
}
const SEQ = {
  arp: { n: 1, t: 'ARP: quem tem este IP?', d: 'Como o PC descobre o MAC do vizinho antes de mandar o primeiro quadro.', c: ['PC-01 192.168.10.21', 'Switch', 'Impressora 192.168.10.50'], m: [
    [0, 1, 'Pergunta para FF:FF:FF:FF:FF:FF', 'O PC-01 sabe o **IP** da impressora, mas o quadro Ethernet exige um **MAC** de destino. Ele grita para todos: "Quem tem 192.168.10.50? Responda para mim."'],
    [1, 2, 'Broadcast sai em todas as portas', 'O switch repassa o broadcast para todas as portas da mesma VLAN. Todos recebem, só o dono do IP responde. Aproveitando, o switch aprende em que porta está o PC-01.'],
    [2, 1, 'Resposta direta: "sou eu, 00-1B-A9-…"', 'A impressora responde em **unicast**, só para o PC-01, informando o próprio MAC.'],
    [1, 0, 'Resposta entregue só ao PC-01', 'O PC-01 guarda o par IP e MAC no **cache ARP**. Você enxerga com [[arp -a]]. Repare que ninguém verificou se a resposta era verdadeira. Guarde isso para o módulo de ataques.']] },
  tcp: { n: 2, t: 'TCP: abrir, conversar e encerrar', d: 'O aperto de mão em três vias, uma perda no caminho e a despedida.', c: ['Cliente', 'Servidor :443'], m: [
    [0, 1, 'SYN, seq=100', 'O cliente pede para abrir uma conexão e informa o número inicial de sequência dele.'],
    [1, 0, 'SYN + ACK, seq=500, ack=101', 'O servidor aceita, manda o número dele e confirma o do cliente: "recebi o 100, espero o 101". Se a porta estivesse fechada, viria **RST**. Se um firewall descartasse, viria silêncio.'],
    [0, 1, 'ACK, ack=501', 'Terceira via. A conexão está **ESTABLISHED** nos dois lados. Só agora trafegam dados.'],
    [0, 1, 'Dados, seq=101, 300 bytes', 'O cliente envia 300 bytes, numerados de 101 a 400.'],
    [1, 0, 'ACK, ack=401', 'O servidor confirma: "recebi tudo até 400, mande a partir do 401".'],
    [0, 1, 'Dados, seq=401 (perdido no caminho)', 'Este segmento se perde. O cliente não recebe a confirmação e, depois de um tempo, percebe.', 1],
    [0, 1, 'Retransmissão, seq=401', 'O cliente reenvia o mesmo trecho. Para a aplicação nada se perdeu, só demorou. Muitas retransmissões no Wireshark apontam para enlace ruim ou congestionado.'],
    [1, 0, 'ACK, ack=701', 'Confirmado. A conversa segue.'],
    [0, 1, 'FIN, ACK', 'O cliente avisa que não tem mais nada a enviar.'],
    [1, 0, 'FIN, ACK', 'O servidor confirma e também encerra.'],
    [0, 1, 'ACK', 'Fim. O cliente ainda fica um tempo em **TIME_WAIT**, estado normal que você verá aos montes no [[netstat]].']] },
  dns: { n: 2, t: 'DNS: do nome ao IP', d: 'A caminhada do resolvedor até quem realmente sabe a resposta.', c: ['PC-01', 'Servidor DNS da empresa', 'Raiz', 'Servidor .br', 'DNS do domínio'], m: [
    [0, 1, 'IP de loja.exemplo.com.br?', 'O PC olha primeiro o próprio cache e o arquivo hosts. Sem resposta, faz uma consulta **recursiva** ao servidor DNS configurado: "resolva para mim e me traga pronto".'],
    [1, 2, 'Quem cuida de .br?', 'O DNS da empresa não tem em cache. Ele passa a fazer consultas **iterativas**, começando pela raiz.'],
    [2, 1, 'Pergunte aos servidores do .br', 'A raiz não sabe o IP da loja, mas sabe quem administra o .br. Isto é uma **referência**.'],
    [1, 3, 'Quem cuida de exemplo.com.br?', 'Mesma pergunta, um degrau abaixo.'],
    [3, 1, 'Pergunte a ns1.exemplo.com.br', 'O .br devolve os registros **NS** do domínio.'],
    [1, 4, 'IP de loja.exemplo.com.br?', 'Agora sim, a pergunta chega a quem tem **autoridade** sobre a zona.'],
    [4, 1, 'A 203.0.113.80, TTL 3600', 'O servidor autoritativo entrega o registro **A** e o prazo de validade: 3600 segundos.'],
    [1, 0, '203.0.113.80', 'O DNS da empresa guarda em cache por até uma hora e responde ao PC. O próximo colega que perguntar recebe na hora. É por isso também que mudanças de DNS "demoram a propagar".']] },
  dhcp: { n: 2, t: 'DHCP: os quatro passos do DORA', d: 'Como um notebook recém-ligado sai do nada e ganha IP, máscara, gateway e DNS.', c: ['Notebook novo', 'Servidor DHCP'], m: [
    [0, 1, 'DISCOVER (broadcast)', 'Sem IP, o notebook grita de 0.0.0.0 para 255.255.255.255: "existe algum servidor DHCP aí?". Vai por UDP, da porta 68 para a 67.'],
    [1, 0, 'OFFER: 192.168.10.57', 'O servidor reserva um endereço e oferece, junto com máscara, gateway, DNS e tempo de concessão.'],
    [0, 1, 'REQUEST (broadcast)', 'O notebook aceita. Ainda em broadcast, para que outros servidores que ofereceram saibam que perderam e liberem o IP deles.'],
    [1, 0, 'ACK: concessão de 8 dias', 'Confirmado. O notebook configura a placa. Na **metade** do prazo ele tenta renovar direto com o servidor. Se nada disso funcionar, o Windows se dá um 169.254.x.x.']] },
  tls: { n: 2, t: 'TLS 1.3: o cadeado do HTTPS', d: 'Como dois desconhecidos combinam um segredo em uma rede que todo mundo pode ouvir.', c: ['Navegador', 'Servidor web'], m: [
    [0, 1, 'ClientHello + chave pública efêmera', 'Depois do TCP aberto, o navegador diz que versões e cifras aceita, informa o nome do site (**SNI**) e já manda a metade pública dele da troca de chaves.'],
    [1, 0, 'ServerHello + chave pública efêmera', 'O servidor escolhe a cifra e manda a metade dele. Cada lado combina a própria chave privada com a pública do outro e chega ao **mesmo segredo**, que nunca passou pela rede.'],
    [1, 0, 'Certificado + assinatura (já cifrado)', 'O servidor prova quem é: envia o certificado e assina a conversa com a chave privada correspondente.'],
    [0, 0, 'Navegador valida o certificado', 'Confere se o nome bate, se está no prazo, se não foi revogado e se a cadeia termina em uma **autoridade certificadora** em que o sistema confia. Falhou algum item, aparece o aviso de site não seguro.'],
    [0, 1, 'Finished', 'O navegador confirma que nada foi alterado no aperto de mão.'],
    [0, 1, 'GET / cifrado', 'Daqui em diante tudo vai cifrado com chave simétrica, que é rápida. Quem escuta vê os IPs, o volume e, em geral, o nome do site, mas não o conteúdo.']] },
  kerberos: { n: 3, t: 'Kerberos: login no domínio', d: 'O que acontece entre digitar a senha e abrir a pasta do setor.', c: ['PC da Marina', 'Controlador de domínio', 'Servidor de arquivos'], m: [
    [0, 1, 'AS-REQ: sou a Marina', 'O PC manda o pedido com um **horário cifrado** pela chave derivada da senha. A senha em si não trafega. Se o relógio estiver mais de 5 minutos fora, o pedido é recusado.'],
    [1, 0, 'AS-REP: aqui está o seu TGT', 'O controlador confere e devolve o **TGT**, um crachá de visitante válido por cerca de 10 horas.'],
    [0, 1, 'TGS-REQ: quero acessar cifs/srv-arquivos', 'Ao abrir a pasta, o PC apresenta o TGT e pede um tíquete para aquele serviço, identificado pelo **SPN**.'],
    [1, 0, 'TGS-REP: tíquete de serviço', 'O controlador emite um tíquete cifrado com a chave do servidor de arquivos, contendo os grupos da Marina.'],
    [0, 2, 'AP-REQ: aqui está o meu tíquete', 'O PC apresenta o tíquete. O servidor abre com a própria chave, sem precisar perguntar nada ao controlador.'],
    [2, 0, 'Acesso conforme as permissões', 'O servidor compara os grupos do tíquete com a lista de permissões da pasta. Por isso, quem entra em um grupo novo precisa **sair e entrar de novo**: o tíquete antigo não tem o grupo.']] },
  dot1x: { n: 4, t: '802.1X: a porta que pede crachá', d: 'O switch só libera a tomada de rede depois que o RADIUS autoriza.', c: ['Notebook (suplicante)', 'Switch (autenticador)', 'RADIUS / NPS'], m: [
    [0, 1, 'Cabo conectado', 'O enlace sobe, mas a porta só aceita mensagens de autenticação (**EAPOL**). Nada de DHCP, nada de rede.'],
    [1, 0, 'EAP: identifique-se', 'O switch pede a identidade.'],
    [0, 1, 'EAP: certificado do computador', 'O notebook responde, de preferência com certificado (**EAP-TLS**).'],
    [1, 2, 'RADIUS Access-Request', 'O switch não decide nada. Ele embrulha a mensagem e leva ao servidor RADIUS, na porta UDP 1812.'],
    [2, 1, 'Access-Accept + VLAN 20', 'O RADIUS valida e responde "pode", com um bônus: em qual VLAN colocar a máquina.'],
    [1, 0, 'Porta liberada na VLAN 20', 'Agora sim o notebook faz DHCP e trabalha. Quem não se autentica fica sem rede ou cai em uma VLAN de visitantes.']] },
  ipsec: { n: 4, t: 'VPN IPsec entre matriz e filial', d: 'As duas fases do IKE e o que a internet consegue enxergar.', c: ['PC da filial', 'Firewall filial', 'Firewall matriz', 'ERP da matriz'], m: [
    [1, 2, 'IKE: propostas e troca de chaves', '**Fase 1.** Os firewalls combinam cifras, trocam chaves Diffie-Hellman e montam um canal protegido entre eles. Porta UDP 500.'],
    [2, 1, 'IKE: autenticação', 'Cada lado prova quem é, por chave pré-compartilhada ou certificado. Se houver NAT no caminho, tudo passa para UDP 4500.'],
    [1, 2, 'IPsec SA: quais redes vão no túnel', '**Fase 2.** Definem o tráfego protegido, por exemplo 10.2.0.0/16 com 10.1.0.0/16. Se as redes não forem espelhadas nos dois lados, a fase 1 sobe e a 2 falha. Erro clássico.'],
    [0, 1, 'Pacote normal: 10.2.0.15 para 10.1.0.8', 'O PC não sabe que existe VPN. Ele só manda para o gateway.'],
    [1, 2, 'ESP: 198.51.100.7 para 203.0.113.10', 'O firewall cifra o pacote inteiro e põe um cabeçalho novo com os IPs públicos. Quem está na internet vê apenas dois firewalls conversando.'],
    [2, 3, 'Pacote original entregue', 'A matriz decifra e entrega. Para o ERP, a filial parece uma rede vizinha. O preço é o espaço do cabeçalho: cuidado com MTU.']] },
  arpspoof: { n: 4, t: 'ARP spoofing e como a rede se defende', d: 'O ataque em visão de defensor: onde está a mentira e que controle a barra.', c: ['Vítima .21', 'Invasor .66', 'Gateway .1'], m: [
    [0, 2, 'Situação normal: vítima fala com o gateway', 'O cache ARP da vítima associa 192.168.10.1 ao MAC verdadeiro do roteador.'],
    [1, 0, 'Resposta ARP falsa: "192.168.10.1 sou eu"', 'O ARP não tem autenticação, então a vítima acredita e troca o MAC no cache.', 1],
    [0, 1, 'Tráfego da vítima vai para o invasor', 'O invasor repassa ao gateway para ninguém notar e fica no meio (**man-in-the-middle**). Sinal visível: em [[arp -a]], dois IPs diferentes com o mesmo MAC.', 1],
    [1, 2, 'Invasor repassa ao gateway', 'O que estiver sem cifra fica exposto. O que usa TLS bem validado continua ilegível, por isso aviso de certificado nunca deve ser ignorado.', 1],
    [2, 0, 'Defesa: DHCP snooping + inspeção de ARP', 'O switch anota quem recebeu qual IP em qual porta (**DHCP snooping**). A **inspeção dinâmica de ARP** compara cada resposta com essa tabela e descarta a mentira na porta do invasor.']] }
};

/* ---------- viagem do pacote ---------- */
const VIAGEM = { nos: ['PC-01', 'Switch', 'Roteador XYZ', 'Internet', 'Servidor web'], p: [
  { a: 0, h: ['AA-PC01', 'AA-GW (gateway)', '192.168.10.21', '203.0.113.80', 64, '51544', '443'], m: [], t: 'O PC monta tudo de dentro para fora. O destino é de outra rede, então o quadro vai endereçado ao **MAC do gateway**, mas o pacote já leva o **IP do servidor**.' },
  { a: 1, h: ['AA-PC01', 'AA-GW (gateway)', '192.168.10.21', '203.0.113.80', 64, '51544', '443'], m: [], t: 'O switch lê só o MAC de destino, consulta a tabela dele e entrega na porta do roteador. Não muda nada.' },
  { a: 2, h: ['BB-WAN', 'CC-Operadora', '198.51.100.7', '203.0.113.80', 63, '40012', '443'], m: [0, 1, 2, 4, 5], t: 'O roteador joga fora o quadro antigo e lê o IP. Consulta a **tabela de rotas**, diminui o TTL, troca o IP privado pelo público (**NAT**) e monta um quadro novo para o próximo salto.' },
  { a: 3, h: ['DD-Op1', 'DD-Op2', '198.51.100.7', '203.0.113.80', 57, '40012', '443'], m: [0, 1, 4], t: 'A cada roteador da operadora o quadro é refeito e o TTL cai um. Os IPs seguem iguais. Se o TTL chegasse a zero, o pacote morreria ali, evitando que rode para sempre em um laço.' },
  { a: 4, h: ['EE-Borda', 'FF-Servidor', '198.51.100.7', '203.0.113.80', 54, '40012', '443'], m: [0, 1, 4], t: 'O servidor abre as camadas de fora para dentro: MAC é meu, IP é meu, porta 443 é do serviço web. Para ele, quem ligou foi 198.51.100.7. O IP privado do PC nunca apareceu.' }] };

/* ---------- treinador de sub-rede ---------- */
function geraSub() {
  const p = um([24, 25, 26, 27, 28, 29, 30, 23, 22, 21, 20]), base = um([[192, 168], [10, rnd(0, 255)], [172, rnd(16, 31)]]), ip = ((base[0] << 24 | base[1] << 16 | rnd(0, 255) << 8 | rnd(1, 254)) >>> 0), r = rede(ip, p), b = bcast(ip, p), tam = 2 ** (32 - p), oc = p > 24 ? 4 : 3, salto = 2 ** ((oc === 4 ? 32 : 24) - p);
  const passo = p === 24 ? 'Em /24 os três primeiros octetos são a rede. O último vai de 0 a 255.' : `/${p} é máscara ${ipS(mascara(p))}. O salto no ${oc}º octeto é 256 − ${256 - salto} = ${salto}. Conte de ${salto} em ${salto}: ${[0, 1, 2, 3].map(k => k * salto).filter(x => x < 256).join(', ')}… O bloco que contém o endereço começa em ${ipS(r)} e termina um antes do próximo, ${ipS(b)}.`;
  const T = [['rede', `Qual é o endereço de rede de **${ipS(ip)}/${p}**?`, ipS(r)], ['bc', `Qual é o broadcast de **${ipS(ip)}/${p}**?`, ipS(b)], ['pri', `Qual é o primeiro IP utilizável na rede de **${ipS(ip)}/${p}**?`, ipS(r + 1)], ['ult', `Qual é o último IP utilizável na rede de **${ipS(ip)}/${p}**?`, ipS(b - 1)], ['hosts', `Quantos hosts utilizáveis cabem em um **/${p}**?`, String(tam - 2)], ['mask', `Escreva a máscara decimal de **/${p}**.`, ipS(mascara(p))]];
  const [k, q, a] = um(T);
  return { q, a, ex: k === 'hosts' ? `Sobram 32 − ${p} = ${32 - p} bits de host. 2^${32 - p} = ${tam}, menos rede e broadcast = ${tam - 2}.` : k === 'mask' ? `${p} bits ligados: ${ipS(mascara(p)).split('.').map(x => (+x).toString(2).padStart(8, '0')).join('.')}.` : passo };
}

/* ---------- switch ---------- */
function labSwitch(e) {
  const P = [['PC-A', 'AA-01'], ['PC-B', 'AA-02'], ['PC-C', 'AA-03'], ['PC-D', 'AA-04']]; let tab = {}, vl = [1, 1, 1, 1], log = 'Escolha origem e destino e envie um quadro. A tabela começa vazia.';
  const op = (s, x) => P.map((p, i) => `<option value="${i}"${i === s ? ' selected' : ''}>${p[0]}</option>`).join('') + (x ? '<option value="b">Broadcast</option>' : '');
  e.innerHTML = `<svg class="sw" viewBox="0 0 442 230" role="img" aria-label="Switch com quatro computadores"></svg><div class="row"><label>De <select id="sw-o">${op(0)}</select></label><label>Para <select id="sw-d">${op(1, 1)}</select></label><button type="button" class="btn p" data-e>Enviar quadro</button><button type="button" class="btn" data-l>Limpar tabela</button></div><p style="margin:14px 0 6px"><strong>VLAN de cada porta</strong></p><div class="row">${P.map((p, i) => `<label>${p[0]} <select data-v="${i}"><option value="1">1</option><option>10</option><option>20</option></select></label>`).join('')}</div><p class="tx" aria-live="polite" style="margin:16px 0"></p><div class="scroll"><table><thead><tr><th>VLAN</th><th>MAC</th><th>Porta</th></tr></thead><tbody></tbody></table></div>`;
  const pinta = (o = -1, d = []) => {
    const X = i => 56 + i * 110, C = { 1: '#8a949e', 10: '#1f66e0', 20: '#ee7c12' };
    el$('svg', e).innerHTML = `<rect x="41" y="8" width="360" height="64" rx="5" fill="#20262c"/><text x="58" y="31" style="fill:#fff">Switch SW-XYZ-01</text>` + P.map((p, i) => `<line x1="${101 + i * 80}" y1="60" x2="${X(i)}" y2="150" stroke="${C[vl[i]]}" stroke-width="${i === o || d.includes(i) ? 10 : 4}"/><rect x="${89 + i * 80}" y="46" width="24" height="18" rx="2" fill="${C[vl[i]]}" stroke="#fff"/><text x="${101 + i * 80}" y="60" text-anchor="middle" style="fill:#fff;font-size:13px">${i + 1}</text><rect x="${X(i) - 50}" y="150" width="100" height="58" rx="5" fill="${i === o ? '#1f66e0' : d.includes(i) ? '#1f9d57' : 'none'}" stroke="var(--ink)" stroke-width="1.5"/><text x="${X(i)}" y="174" text-anchor="middle" ${i === o || d.includes(i) ? 'style="fill:#fff"' : ''}>${p[0]}</text><text x="${X(i)}" y="194" text-anchor="middle" style="font-size:15px;${i === o || d.includes(i) ? 'fill:#fff' : ''}">${i === o ? 'enviou' : d.includes(i) ? 'recebeu' : p[1]}</text>`).join('');
    el$('.tx', e).innerHTML = inl(log); const r = Object.entries(tab); el$('tbody', e).innerHTML = r.length ? r.map(([k, v]) => `<tr><td>${k.split('|')[0]}</td><td>${k.split('|')[1]}</td><td>${v + 1}</td></tr>`).join('') : '<tr><td colspan="3">Vazia</td></tr>';
  };
  el$('[data-e]', e).onclick = () => {
    const o = +el$('#sw-o', e).value, dv = el$('#sw-d', e).value, d = +dv, v = vl[o]; if (dv !== 'b' && o === d) { log = 'Origem e destino são o mesmo computador. O quadro nem sai da placa.'; return pinta(); }
    const novo = tab[v + '|' + P[o][1]] === undefined; tab[v + '|' + P[o][1]] = o; const ap = novo ? `O switch **aprendeu** que ${P[o][1]} está na porta ${o + 1}. ` : `O switch já conhecia ${P[o][1]}. `;
    const viz = P.map((_, i) => i).filter(i => i !== o && vl[i] === v);
    if (dv === 'b') { log = ap + (viz.length ? `Destino FF-FF: broadcast vai para todas as outras portas da VLAN ${v}.` : `Broadcast, mas não há mais ninguém na VLAN ${v}.`); return pinta(o, viz); }
    if (vl[d] !== v) { log = ap + `${P[d][0]} está na VLAN ${vl[d]} e a origem na VLAN ${v}. O switch **inunda só a VLAN ${v}** e o quadro nunca chega. Para falar entre VLANs é preciso um roteador.`; return pinta(o, viz); }
    const pt = tab[v + '|' + P[d][1]];
    if (pt === undefined) { log = ap + `Ele **não sabe** onde está ${P[d][1]}, então inunda: manda para todas as portas da VLAN ${v}, menos a de origem. Agora faça o ${P[d][0]} responder.`; pinta(o, viz); }
    else { log = ap + `Ele sabe que ${P[d][1]} está na porta ${pt + 1} e entrega **só lá**. É isso que separa o switch do antigo hub.`; pinta(o, [pt]); }
  };
  el$('[data-l]', e).onclick = () => { tab = {}; log = 'Tabela limpa. É o que acontece ao reiniciar o switch.'; pinta(); };
  el$$('[data-v]', e).forEach(s => s.onchange = () => { vl[+s.dataset.v] = +s.value; tab = {}; log = 'VLAN alterada. A tabela foi limpa para você observar o aprendizado de novo.'; pinta(); }); pinta();
}

/* ---------- firewall ---------- */
const FWM = [
  { t: 'Internet para a equipe', d: 'A rede interna navega e usa DNS. Da internet, nada entra. A regra atual foi feita às pressas.', ini: [['permitir', 'LAN', 'INTERNET', 'QUALQUER']], f: [['LAN', 'INTERNET', 'HTTPS', 1, 'Marina abre um site'], ['LAN', 'INTERNET', 'DNS', 1, 'PC resolve um nome'], ['INTERNET', 'LAN', 'RDP', 0, 'Robô tenta Área de Trabalho Remota'], ['LAN', 'INTERNET', 'SMB', 0, 'PC infectado procura SMB na internet']], s: 'Liberar QUALQUER para fora deixava o SMB escapar. Duas regras de permissão bem específicas bastam. O resto cai na negação implícita.' },
  { t: 'Publicar o site com DMZ', d: 'O site fica na DMZ. Se ele for invadido, não pode alcançar a LAN, exceto o banco de dados.', f: [['INTERNET', 'DMZ', 'HTTPS', 1, 'Cliente acessa o site'], ['INTERNET', 'DMZ', 'RDP', 0, 'Robô tenta RDP no servidor web'], ['DMZ', 'LAN', 'SQL', 1, 'Site consulta o banco'], ['DMZ', 'LAN', 'SMB', 0, 'Servidor web invadido tenta pastas da LAN'], ['INTERNET', 'LAN', 'SQL', 0, 'Varredura procura o banco']], s: 'Cada fluxo necessário vira uma regra com origem, destino e serviço exatos.' },
  { t: 'A ordem importa', d: 'A equipe de TI acessa servidores por RDP. Os demais não. Todos usam SMB nos servidores. Visitantes só saem para a internet.', ini: [['permitir', 'LAN', 'SERVIDORES', 'QUALQUER']], f: [['TI', 'SERVIDORES', 'RDP', 1, 'Analista administra o servidor'], ['LAN', 'SERVIDORES', 'RDP', 0, 'Usuário comum tenta RDP'], ['LAN', 'SERVIDORES', 'SMB', 1, 'Usuário abre a pasta do setor'], ['VISITANTES', 'SERVIDORES', 'SMB', 0, 'Visitante procura pastas'], ['VISITANTES', 'INTERNET', 'HTTPS', 1, 'Visitante navega']], s: 'A regra ampla que já estava lá deixava passar RDP. Troque por SMB, ou ponha uma negação de RDP **acima** dela.' }];
function labFw(e) {
  let mi = 0, R = []; const Z = ['QUALQUER', 'LAN', 'TI', 'DMZ', 'SERVIDORES', 'VISITANTES', 'INTERNET'], V = ['QUALQUER', 'HTTPS', 'DNS', 'RDP', 'SMB', 'SQL'];
  const sel = (i, k, l) => `<select data-i="${i}" data-k="${k}" aria-label="${['Ação', 'Origem', 'Destino', 'Serviço'][k]} da regra ${i + 1}">${l.map(x => `<option${R[i][k] === x ? ' selected' : ''}>${x}</option>`).join('')}</select>`;
  const carrega = () => { R = (FWM[mi].ini || []).map(r => [...r]); pinta(); };
  function pinta() {
    const m = FWM[mi];
    e.innerHTML = `<div class="row" style="margin-bottom:12px"><label>Missão <select id="fw-m">${FWM.map((x, i) => `<option value="${i}"${i === mi ? ' selected' : ''}>${x.t}</option>`).join('')}</select></label></div><p>${m.d}</p><div>${R.map((r, i) => `<div class="fwr"><b class="nr">${i + 1}</b>${sel(i, 0, ['permitir', 'negar'])}${sel(i, 1, Z)}${sel(i, 2, Z)}${sel(i, 3, V)}<div class="mv"><button type="button" data-u="${i}" aria-label="Subir regra ${i + 1}">↑</button><button type="button" data-x="${i}" aria-label="Apagar regra ${i + 1}">×</button></div></div>`).join('')}</div><p class="mut sm">Última linha, sempre presente: negar QUALQUER para QUALQUER (negação implícita).</p><div class="row"><button type="button" class="btn" data-n>Adicionar regra</button><button type="button" class="btn p" data-t>Testar tráfego</button></div><div class="rs" aria-live="polite" style="margin-top:14px"></div>`;
    el$('#fw-m', e).onchange = x => { mi = +x.target.value; carrega(); };
    el$$('.fwr select', e).forEach(s => s.onchange = () => R[+s.dataset.i][+s.dataset.k] = s.value);
    el$$('[data-u]', e).forEach(b => b.onclick = () => { const i = +b.dataset.u; if (i) [R[i - 1], R[i]] = [R[i], R[i - 1]]; pinta(); });
    el$$('[data-x]', e).forEach(b => b.onclick = () => { R.splice(+b.dataset.x, 1); pinta(); });
    el$('[data-n]', e).onclick = () => { R.push(['permitir', 'LAN', 'INTERNET', 'HTTPS']); pinta(); };
    el$('[data-t]', e).onclick = () => {
      const c = (a, b) => a === 'QUALQUER' || a === b; let ok = 0;
      const h = m.f.map(([o, d, s, q, n]) => { const i = R.findIndex(r => c(r[1], o) && c(r[2], d) && c(r[3], s)), p = i >= 0 && R[i][0] === 'permitir', g = p === !!q; ok += g; return `<div class="chk${g ? ' ok' : ''}"><span><strong>${n}</strong> (${o} para ${d}, ${s}): ${p ? 'passou' : 'bloqueado'} ${i >= 0 ? 'pela regra ' + (i + 1) : 'pela negação implícita'}. ${g ? 'Correto.' : q ? 'Deveria passar.' : 'Não deveria passar.'}</span></div>`; }).join('');
      el$('.rs', e).innerHTML = h + `<p style="margin-top:12px"><strong>${ok === m.f.length ? 'Política aprovada. ' + inl(m.s) : `${ok} de ${m.f.length} fluxos corretos. Leia qual regra casou primeiro e ajuste.`}</strong></p>`;
    };
  } carrega();
}

/* ---------- caça no log ---------- */
const LOGS = [
  { t: 'Logon fora de hora', p: 'Marque os eventos que contam a história do ataque.', l: [['08:02 4624 Logon tipo 2 usuario=marina origem=PC-MARINA', 0], ['08:05 4624 Logon tipo 3 usuario=joao origem=192.168.10.34', 0], ['09:41 4625 Falha usuario=joao origem=192.168.10.34 (senha incorreta)', 0], ['09:41 4624 Logon tipo 3 usuario=joao origem=192.168.10.34', 0], ['02:13 4625 Falha usuario=administrador origem=192.168.30.77 (x214 em 3 min)', 1], ['02:16 4624 Logon tipo 10 usuario=administrador origem=192.168.30.77', 1], ['02:18 4720 Conta criada: suporte_ti2 por administrador', 1], ['02:19 4732 suporte_ti2 adicionada ao grupo Administradores', 1], ['02:31 1102 Log de seguranca foi limpo por administrador', 1], ['07:00 4634 Logoff usuario=backup_svc', 0]], ex: 'Força bruta (4625 em massa), sucesso logo depois por RDP (tipo 10), criação de conta para persistir, elevação ao grupo de administradores e limpeza do log para apagar rastros. A falha única do João às 09:41 é só alguém errando a senha.' },
  { t: 'Firewall na madrugada', p: 'Marque os indícios de máquina comprometida.', l: [['01:10 ALLOW 192.168.10.5 > 20.190.0.10:443 windows update 48 MB recebidos', 0], ['01:12 DENY 192.0.2.9 > IP publico:3389 (internet)', 0], ['01:20 ALLOW 192.168.10.44 > 203.0.113.66:443 1 KB, repetindo a cada 60 s', 1], ['01:21 ALLOW 192.168.10.44 > 203.0.113.66:443 1 KB, repetindo a cada 60 s', 1], ['01:40 DENY 192.168.10.44 > 192.168.20.0/24:445 254 destinos em 9 s', 1], ['02:05 ALLOW 192.168.10.44 > 203.0.113.66:443 11 GB enviados', 1], ['02:10 ALLOW SRV-BKP > nuvem-backup:443 80 GB enviados (janela agendada)', 0], ['03:00 ALLOW DC01 > pool.ntp.br:123', 0]], ex: 'O PC .44 fala com o mesmo IP em intervalos fixos (**beaconing**, típico de comando e controle), varre a porta 445 de outra VLAN (**movimento lateral**) e envia 11 GB para fora (**exfiltração**). A tentativa de RDP vinda da internet foi negada e é ruído comum. O backup grande estava agendado.' },
  { t: 'DNS que fala demais', p: 'Marque as consultas suspeitas.', l: [['PC-07 A www.exemplo.com.br', 0], ['PC-12 A login.microsoftonline.com', 0], ['PC-19 TXT 4d5a90000300.dados.exemplo-ruim.test (3.900 consultas/h)', 1], ['PC-19 TXT 0400ffff0000.dados.exemplo-ruim.test', 1], ['PC-03 PTR 21.10.168.192.in-addr.arpa', 0], ['PC-22 A rnicrosoft-login.test', 1], ['DC01 SRV _ldap._tcp.dc._msdcs.empresa.local', 0]], ex: 'Milhares de consultas TXT com nomes longos e aleatórios para um único domínio indicam **túnel DNS**. O domínio com **rn** imitando a letra **m** é página falsa. PTR e SRV são rotina, e o SRV é justamente como os PCs acham o controlador de domínio.' }];
function labLog(e) {
  let k = 0; const pinta = () => {
    const L = LOGS[k]; e.innerHTML = `<div class="row" style="margin-bottom:10px"><label>Caso <select id="lg-c">${LOGS.map((l, i) => `<option value="${i}"${i === k ? ' selected' : ''}>${l.t}</option>`).join('')}</select></label></div><p>${L.p}</p>${L.l.map((x, i) => `<button type="button" class="log" data-i="${i}" aria-pressed="false">${esc(x[0])}</button>`).join('')}<div class="row" style="margin-top:14px"><button type="button" class="btn p" data-c>Conferir</button></div><div class="ex" aria-live="polite"></div>`;
    el$('#lg-c', e).onchange = x => { k = +x.target.value; pinta(); };
    el$$('.log', e).forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
    el$('[data-c]', e).onclick = () => { let er = 0; el$$('.log', e).forEach((b, i) => { const m = b.getAttribute('aria-pressed') === 'true'; b.classList.remove('c', 'e'); if (L.l[i][1]) b.classList.add(m ? 'c' : 'e'); else if (m) b.classList.add('e'); if (m !== !!L.l[i][1]) er++; }); el$('.ex', e).innerHTML = `<p><strong>${er ? er + (er > 1 ? ' linhas' : ' linha') + ' para rever, em vermelho.' : 'Leitura perfeita.'}</strong> ${inl(L.ex)}</p>`; };
  }; pinta();
}

/* ---------- CLI estilo Cisco IOS ---------- */
const CLIM = [
  { t: 'Primeira configuração', h: 'Switch', d: 'Tire o switch da caixa: nome, senha de enable, IP de gerência e gravar.', c: [['Nome SW-XYZ-01', s => s.host === 'SW-XYZ-01'], ['Senha de enable com secret', s => s.g.some(l => /^enable secret /.test(l))], ['VLAN 1 com IP 192.168.10.2 255.255.255.0', s => /ip address 192\.168\.10\.2 255\.255\.255\.0/.test((s.i.Vlan1 || []).join())], ['Interface VLAN 1 ligada', s => (s.i.Vlan1 || []).includes('no shutdown')], ['Gateway padrão 192.168.10.1', s => s.g.includes('ip default-gateway 192.168.10.1')], ['Configuração salva', s => s.salvo]], r: 'enable\nconfigure terminal\nhostname SW-XYZ-01\nenable secret Lab#2027\ninterface vlan 1\n ip address 192.168.10.2 255.255.255.0\n no shutdown\n exit\nip default-gateway 192.168.10.1\nend\ncopy running-config startup-config' },
  { t: 'VLANs e trunk', h: 'SW-XYZ-01', d: 'Separe Administrativo (10) e Vendas (20) e leve as duas até o outro switch por um trunk.', c: [['VLAN 10 chamada ADM', s => s.v[10] === 'ADM'], ['VLAN 20 chamada VENDAS', s => s.v[20] === 'VENDAS'], ['Fa0/1 em modo access na VLAN 10', s => tem(s, 'FastEthernet0/1', 'switchport mode access', 'switchport access vlan 10')], ['Fa0/2 em modo access na VLAN 20', s => tem(s, 'FastEthernet0/2', 'switchport mode access', 'switchport access vlan 20')], ['Gi0/1 como trunk', s => tem(s, 'GigabitEthernet0/1', 'switchport mode trunk')], ['Trunk permite só 10 e 20', s => tem(s, 'GigabitEthernet0/1', 'switchport trunk allowed vlan 10,20')]], r: 'enable\nconfigure terminal\nvlan 10\n name ADM\nvlan 20\n name VENDAS\ninterface fa0/1\n switchport mode access\n switchport access vlan 10\ninterface fa0/2\n switchport mode access\n switchport access vlan 20\ninterface gi0/1\n switchport mode trunk\n switchport trunk allowed vlan 10,20\nend\nshow vlan brief' },
  { t: 'Roteador: VLANs, NAT e saída', h: 'R-XYZ', d: 'Faça o roteamento entre VLANs com subinterfaces e libere a internet com PAT. A WAN é Gi0/1, gateway da operadora 198.51.100.1.', c: [['Gi0/0 ligada', s => tem(s, 'GigabitEthernet0/0', 'no shutdown')], ['Gi0/0.10: dot1Q 10, IP 192.168.10.1/24', s => tem(s, 'GigabitEthernet0/0.10', 'encapsulation dot1q 10', 'ip address 192.168.10.1 255.255.255.0')], ['Gi0/0.20: dot1Q 20, IP 192.168.20.1/24', s => tem(s, 'GigabitEthernet0/0.20', 'encapsulation dot1q 20', 'ip address 192.168.20.1 255.255.255.0')], ['Gi0/1 com 198.51.100.7/24 e ligada', s => tem(s, 'GigabitEthernet0/1', 'ip address 198.51.100.7 255.255.255.0', 'no shutdown')], ['NAT inside nas duas subinterfaces, outside na WAN', s => tem(s, 'GigabitEthernet0/0.10', 'ip nat inside') && tem(s, 'GigabitEthernet0/0.20', 'ip nat inside') && tem(s, 'GigabitEthernet0/1', 'ip nat outside')], ['ACL 1 permite 192.168.0.0 0.0.255.255', s => s.g.includes('access-list 1 permit 192.168.0.0 0.0.255.255')], ['PAT com overload na Gi0/1', s => s.g.includes('ip nat inside source list 1 interface GigabitEthernet0/1 overload')], ['Rota padrão para 198.51.100.1', s => s.g.includes('ip route 0.0.0.0 0.0.0.0 198.51.100.1')]], r: 'enable\nconfigure terminal\ninterface gi0/0\n no shutdown\ninterface gi0/0.10\n encapsulation dot1q 10\n ip address 192.168.10.1 255.255.255.0\n ip nat inside\ninterface gi0/0.20\n encapsulation dot1q 20\n ip address 192.168.20.1 255.255.255.0\n ip nat inside\ninterface gi0/1\n ip address 198.51.100.7 255.255.255.0\n ip nat outside\n no shutdown\n exit\naccess-list 1 permit 192.168.0.0 0.0.255.255\nip nat inside source list 1 interface gi0/1 overload\nip route 0.0.0.0 0.0.0.0 198.51.100.1\nend' },
  { t: 'Endurecer o switch', h: 'SW-XYZ-01', d: 'SSH no lugar de telnet, porta com limite de MACs, defesa contra DHCP falso e porta sem uso desligada.', c: [['Domínio empresa.local', s => s.g.includes('ip domain-name empresa.local')], ['Chave RSA de 2048 bits', s => s.g.includes('crypto key generate rsa modulus 2048')], ['SSH versão 2', s => s.g.includes('ip ssh version 2')], ['Usuário local com secret', s => s.g.some(l => /^username \S+ .*secret /.test(l))], ['VTY só com SSH e login local', s => tem(s, 'line vty 0 4', 'transport input ssh', 'login local')], ['Fa0/1: access, port-security com no máximo 2 MACs', s => tem(s, 'FastEthernet0/1', 'switchport mode access', 'switchport port-security', 'switchport port-security maximum 2')], ['Fa0/1: portfast e bpduguard', s => tem(s, 'FastEthernet0/1', 'spanning-tree portfast', 'spanning-tree bpduguard enable')], ['DHCP snooping global e na VLAN 10', s => s.g.includes('ip dhcp snooping') && s.g.includes('ip dhcp snooping vlan 10')], ['Uplink Gi0/1 confiável para DHCP', s => tem(s, 'GigabitEthernet0/1', 'ip dhcp snooping trust')], ['Fa0/24 desligada', s => tem(s, 'FastEthernet0/24', 'shutdown')]], r: 'enable\nconfigure terminal\nip domain-name empresa.local\ncrypto key generate rsa modulus 2048\nip ssh version 2\nusername admin privilege 15 secret Lab#2027\nline vty 0 4\n transport input ssh\n login local\ninterface fa0/1\n switchport mode access\n switchport port-security\n switchport port-security maximum 2\n spanning-tree portfast\n spanning-tree bpduguard enable\ninterface gi0/1\n ip dhcp snooping trust\ninterface fa0/24\n shutdown\n exit\nip dhcp snooping\nip dhcp snooping vlan 10\nend' },
  { t: 'OSPF entre matriz e filial', h: 'R-XYZ', d: 'Anuncie as redes da matriz por OSPF na área 0 e proteja a interface dos usuários.', c: [['Router-ID 1.1.1.1', s => tem(s, 'router ospf 1', 'router-id 1.1.1.1')], ['Rede 192.168.10.0/24 na área 0', s => tem(s, 'router ospf 1', 'network 192.168.10.0 0.0.0.255 area 0')], ['Enlace 10.0.0.0/30 na área 0', s => tem(s, 'router ospf 1', 'network 10.0.0.0 0.0.0.3 area 0')], ['Gi0/0 passiva', s => tem(s, 'router ospf 1', 'passive-interface GigabitEthernet0/0')]], r: 'enable\nconfigure terminal\nrouter ospf 1\n router-id 1.1.1.1\n network 192.168.10.0 0.0.0.255 area 0\n network 10.0.0.0 0.0.0.3 area 0\n passive-interface gi0/0\nend' }];
const tem = (s, c, ...l) => l.every(x => (s.i[c] || []).includes(x));
// Gramática por modo. <x> = argumento livre, <if> = interface, <n> = número, <ip> = IPv4, <+> = resto da linha.
const GR = {
  user: ['enable', 'show version', 'exit'],
  priv: ['configure terminal', 'show running-config', 'show vlan brief', 'show ip interface brief', 'show interfaces trunk', 'show ip route', 'show mac address-table', 'show version', 'copy running-config startup-config', 'write memory', 'write', 'disable', 'exit', 'ping <ip>'],
  cfg: ['hostname <x>', 'enable secret <x>', 'enable password <x>', 'service password-encryption', 'banner motd <+>', 'vlan <n>', 'interface vlan <n>', 'interface range <+>', 'interface <if>', 'ip default-gateway <ip>', 'ip route <ip> <ip> <ip>', 'ip routing', 'ip domain-name <x>', 'ip ssh version <n>', 'crypto key generate rsa modulus <n>', 'crypto key generate rsa', 'username <x> privilege <n> secret <x>', 'username <x> secret <x>', 'line vty <n> <n>', 'line console <n>', 'router ospf <n>', 'access-list <n> permit <ip> <ip>', 'access-list <n> deny <ip> <ip>', 'access-list <n> permit any', 'ip nat inside source list <n> interface <if> overload', 'ip dhcp snooping vlan <n>', 'ip dhcp snooping', 'ip name-server <ip>', 'logging host <ip>', 'ntp server <x>', 'end', 'exit'],
  if: ['description <+>', 'switchport mode access', 'switchport mode trunk', 'switchport access vlan <n>', 'switchport trunk allowed vlan <x>', 'switchport trunk native vlan <n>', 'switchport port-security maximum <n>', 'switchport port-security violation <x>', 'switchport port-security mac-address sticky', 'switchport port-security', 'spanning-tree portfast', 'spanning-tree bpduguard enable', 'channel-group <n> mode active', 'ip address <ip> <ip>', 'ip nat inside', 'ip nat outside', 'ip helper-address <ip>', 'ip dhcp snooping trust', 'encapsulation dot1q <n>', 'shutdown', 'end', 'exit'],
  vlan: ['name <x>', 'end', 'exit'], line: ['login local', 'login', 'password <x>', 'transport input ssh', 'transport input telnet', 'exec-timeout <n> <n>', 'end', 'exit'],
  rt: ['router-id <ip>', 'network <ip> <ip> area <n>', 'passive-interface <if>', 'default-information originate', 'end', 'exit']
};
const ifn = s => { const m = s.toLowerCase().match(/^(gigabitethernet|gigabit|gig|gi|g|fastethernet|fast|fa|f)(\d+\/\d+(?:\.\d+)?)$/); return m ? (m[1][0] === 'g' ? 'GigabitEthernet' : 'FastEthernet') + m[2] : null; };
function casa(modo, linha) {
  const w = linha.trim().split(/\s+/); let melhor = null;
  for (const g of GR[modo]) {
    const t = g.split(' '), o = [], a = []; let i = 0, ok = true, ex = 0;
    for (let k = 0; k < t.length && ok; k++) {
      const x = t[k], y = w[i]; if (y === undefined) { ok = false; break; }
      if (x === '<+>') { o.push(w.slice(i).join(' ')); a.push(w.slice(i).join(' ')); i = w.length; }
      else if (x === '<if>') { let z = ifn(y); if (!z && w[i + 1] && (z = ifn(y + w[i + 1]))) i++; if (!z) ok = false; o.push(z); a.push(z); i++; }
      else if (x === '<n>') { if (!/^\d+$/.test(y)) ok = false; o.push(y); a.push(y); i++; }
      else if (x === '<ip>') { if (ipN(y) === null) ok = false; o.push(y); a.push(y); i++; }
      else if (x === '<x>') { o.push(y); a.push(y); i++; }
      else { if (!x.startsWith(y.toLowerCase())) ok = false; else if (x === y.toLowerCase()) ex++; o.push(x); i++; }
    }
    if (ok && i === w.length && (!melhor || ex > melhor.ex)) melhor = { g, l: o.join(' '), a, ex };
  }
  return melhor;
}
function novoIOS(h) { return { host: h, g: [], i: {}, v: { 1: 'default' }, modo: 'user', ctx: null, salvo: false }; }
function ios(s, linha) {
  const w = linha.trim(); if (!w) return ''; if (w === '?') return GR[s.modo].join('\n');
  if (/^do\s/i.test(w) && s.modo !== 'user' && s.modo !== 'priv') { const m = s.modo; s.modo = 'priv'; const r = ios(s, w.slice(3)); s.modo = m; return r; }
  const neg = /^no\s/i.test(w) && s.modo !== 'user' && s.modo !== 'priv', c = casa(s.modo, neg ? w.slice(3) : w);
  let modoC = s.modo, cc = c;
  if (!c && ['if', 'vlan', 'line', 'rt'].includes(s.modo) && !neg) { cc = casa('cfg', w); modoC = 'cfg'; } // o IOS aceita comando global dentro de submodo
  if (!cc) { const outro = Object.keys(GR).find(k => k !== s.modo && !neg && casa(k, w)); const nm = { user: 'usuário (>)', priv: 'privilegiado (#)', cfg: 'configuração global', if: 'configuração de interface', vlan: 'VLAN', line: 'line', rt: 'router' }; return "% Invalid input detected at '^' marker." + (outro ? `\n[dica] Este comando existe no modo ${nm[outro]}.` : '\n[dica] Digite ? para ver os comandos deste modo.'); }
  const { g, l, a } = cc; const put = (arr, x, re) => { if (re) { const k = arr.findIndex(z => re.test(z)); if (k >= 0) arr.splice(k, 1); } if (!arr.includes(x)) arr.push(x); };
  if (s.modo === 'user') { if (g === 'enable') s.modo = 'priv'; else if (g === 'show version') return 'Cisco IOS Software (simulado para estudo)'; return ''; }
  if (modoC === 'priv') {
    if (g === 'configure terminal') { s.modo = 'cfg'; return 'Enter configuration commands, one per line.  End with CNTL/Z.'; }
    if (g.startsWith('copy') || g.startsWith('write')) { s.salvo = true; return 'Building configuration...\n[OK]'; }
    if (g === 'disable' || g === 'exit') { s.modo = 'user'; return ''; }
    if (g === 'show running-config') return ['hostname ' + s.host, ...s.g, ...Object.entries(s.v).filter(([k]) => k > 1).flatMap(([k, n]) => ['vlan ' + k, ' name ' + n]), ...Object.entries(s.i).flatMap(([k, L]) => ['!', (/^(line|router)/.test(k) ? '' : 'interface ') + k, ...L.map(x => ' ' + x)]), 'end'].join('\n');
    if (g === 'show vlan brief') { const pt = [...Array(24)].map((_, i) => 'FastEthernet0/' + (i + 1)); return 'VLAN Name             Ports\n' + Object.entries(s.v).map(([k, n]) => k.padEnd(5) + n.padEnd(17) + pt.filter(p => { const L = s.i[p] || []; if (L.includes('switchport mode trunk')) return false; const x = L.find(z => z.startsWith('switchport access vlan')); return (x ? x.split(' ').pop() : '1') === k; }).map(p => p.replace('FastEthernet', 'Fa')).join(', ')).join('\n'); }
    if (g === 'show ip interface brief') return 'Interface              IP-Address      Status\n' + (Object.entries(s.i).filter(([k]) => !/^(line|router)/.test(k)).map(([k, L]) => k.padEnd(23) + ((L.find(x => x.startsWith('ip address')) || '  unassigned').split(' ')[2] || 'unassigned').padEnd(16) + (L.includes('shutdown') || (/^(Vlan|Gigabit)/.test(k) && !k.includes('.') && !L.includes('no shutdown') && L.some(x => x.startsWith('ip address'))) ? 'administratively down' : 'up')).join('\n') || '(nenhuma interface configurada)');
    if (g === 'show interfaces trunk') { const T = Object.entries(s.i).filter(([, L]) => L.includes('switchport mode trunk')); return T.length ? 'Port                 Vlans allowed\n' + T.map(([k, L]) => k.padEnd(21) + ((L.find(x => x.includes('allowed vlan')) || ' 1-4094').split(' ').pop())).join('\n') : '(nenhum trunk)'; }
    if (g === 'show ip route') { const R = Object.entries(s.i).flatMap(([k, L]) => L.filter(x => x.startsWith('ip address')).map(x => { const [, , i, m] = x.split(' '), p = ipN(m).toString(2).replace(/0/g, '').length; return `C  ${ipS(rede(ipN(i), p))}/${p} is directly connected, ${k}`; })).concat(s.g.filter(x => x.startsWith('ip route')).map(x => { const p = x.split(' '); return `S${p[2] === '0.0.0.0' ? '*' : ' '} ${p[2]} ${p[3]} [1/0] via ${p[4]}`; })); return R.join('\n') || '(tabela vazia)'; }
    if (g === 'show mac address-table') return 'Vlan  Mac Address       Type     Ports\n1     001b.a9c4.1010    DYNAMIC  Fa0/3\n1     3c52.8201.77aa    DYNAMIC  Gi0/1';
    if (g.startsWith('ping')) return 'Sending 5, 100-byte ICMP Echos to ' + a[0] + '\n[dica] Este simulador valida configuração. Para testar conectividade real, repita no Packet Tracer.';
    return 'Cisco IOS Software (simulado para estudo)';
  }
  if (g === 'end') { s.modo = 'priv'; s.ctx = null; return ''; }
  if (g === 'exit') { s.modo = s.modo === 'cfg' ? 'priv' : 'cfg'; s.ctx = null; return ''; }
  s.salvo = false;
  if (modoC === 'cfg') {
    if (neg) { if (g === 'vlan <n>') delete s.v[a[0]]; else s.g = s.g.filter(x => !(x === l || x.startsWith(l + ' '))); return ''; }
    if (g.startsWith('hostname')) { s.host = a[0]; s.modo = 'cfg'; return ''; }
    if (g === 'vlan <n>') { if (+a[0] < 1 || +a[0] > 4094) return '% VLAN fora da faixa 1-4094'; s.v[a[0]] ??= 'VLAN' + a[0].padStart(4, '0'); s.modo = 'vlan'; s.ctx = [a[0]]; return ''; }
    if (g.startsWith('interface')) { if (g.includes('range')) { const m = a[0].replace(/\s/g, '').match(/^([a-z]+\d+\/)(\d+)-(\d+)$/i); if (!m || !ifn(m[1] + m[2])) return '% Use, por exemplo: interface range fa0/1 - 12'; s.ctx = []; for (let k = +m[2]; k <= +m[3] && k < 49; k++) s.ctx.push(ifn(m[1] + k)); } else s.ctx = [g.includes('vlan') ? 'Vlan' + a[0] : a[0]]; s.ctx.forEach(k => s.i[k] ??= []); s.modo = 'if'; return ''; }
    if (g.startsWith('line')) { s.ctx = [l]; s.i[l] ??= []; s.modo = 'line'; return ''; }
    if (g.startsWith('router')) { s.ctx = [l]; s.i[l] ??= []; s.modo = 'rt'; return ''; }
    if (g === 'crypto key generate rsa') return '[dica] Informe o tamanho: crypto key generate rsa modulus 2048';
    s.modo = 'cfg'; put(s.g, l, /^(ip default-gateway|ip domain-name|ip ssh|enable secret)/.test(l) ? new RegExp('^' + l.split(' ').slice(0, 2).join(' ') + ' ') : null); return g.startsWith('crypto') ? '% Generating RSA keys...\n[OK]' : '';
  }
  if (s.modo === 'vlan') { if (!neg) s.v[s.ctx[0]] = a[0]; return ''; }
  for (const k of s.ctx) {
    const L = s.i[k];
    if (g === 'shutdown') { s.i[k] = L.filter(x => !x.endsWith('shutdown')); s.i[k].push(neg ? 'no shutdown' : 'shutdown'); continue; }
    if (neg) { s.i[k] = L.filter(x => !(x === l || x.startsWith(l + ' '))); continue; }
    const cv = g.startsWith('network') || g.startsWith('passive') ? null : new RegExp('^' + g.replace(/ <.*/, '').replace(/(mode|input|nat) \w+$/, '$1') + '( |$)');
    if (g === 'switchport port-security') { if (!L.includes(l)) L.push(l); } else put(L, l, cv);
  }
  return g.includes('access vlan') && !s.v[a[0]] ? (s.v[a[0]] = 'VLAN' + a[0].padStart(4, '0'), '% Access VLAN does not exist. Creating vlan ' + a[0]) : g === 'spanning-tree portfast' ? '%Warning: portfast should only be enabled on ports connected to a single host.' : '';
}
const promptIOS = s => s.host + { user: '>', priv: '#', cfg: '(config)#', if: s.ctx && s.ctx.length > 1 ? '(config-if-range)#' : s.ctx?.[0]?.includes('.') ? '(config-subif)#' : '(config-if)#', vlan: '(config-vlan)#', line: '(config-line)#', rt: '(config-router)#' }[s.modo];
function terminal(e, prompt, roda, boas) {
  e.innerHTML = `<div class="term"><div class="out">${esc(boas)}\n</div><form><label for="tm-${terminal.n = (terminal.n || 0) + 1}"></label><input id="tm-${terminal.n}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"></form></div>`;
  const t = el$('.term', e), o = el$('.out', e), i = el$('input', e), lb = el$('label', e), H = []; let h = 0; lb.textContent = prompt();
  const vai = c => { o.append(prompt() + ' ' + c + '\n'); const r = roda(c); if (r === null) o.textContent = ''; else if (r) o.append(r + '\n'); lb.textContent = prompt(); t.scrollTop = t.scrollHeight; };
  el$('form', e).onsubmit = x => { x.preventDefault(); const v = i.value; i.value = ''; if (v.trim()) H.push(v); h = H.length; vai(v); };
  i.onkeydown = x => { if (x.key === 'ArrowUp' && h) { i.value = H[--h]; x.preventDefault(); } else if (x.key === 'ArrowDown') { i.value = H[++h] || ''; if (h > H.length) h = H.length; x.preventDefault(); } };
  t.onclick = () => { if (!getSelection().toString()) i.focus({ preventScroll: true }); }; return vai;
}
function labCli(e, mi = 0) {
  const m = CLIM[mi]; let s = novoIOS(m.h);
  e.innerHTML = `<div class="row" style="margin-bottom:10px"><label>Missão <select id="cl-m">${CLIM.map((x, i) => `<option value="${i}"${i === mi ? ' selected' : ''}>${x.t}</option>`).join('')}</select></label></div><p>${m.d}</p><div class="duo"><div class="tt"></div><div><strong>Objetivos</strong><div class="cs"></div><details><summary>Ver uma solução</summary><div class="cb"><button type="button" data-copia>Copiar</button><pre><code>${esc(m.r)}</code></pre></div></details></div></div><p class="mut sm" style="margin-top:12px">Digite ? para listar os comandos do modo. Abreviações funcionam: conf t, int fa0/1, sh run.</p>`;
  const ck = () => el$('.cs', e).innerHTML = m.c.map(([t, f]) => `<div class="chk${f(s) ? ' ok' : ''}"><span>${t}</span></div>`).join('') + (m.c.every(([, f]) => f(s)) ? '<p><strong>Missão cumprida.</strong></p>' : '');
  terminal(el$('.tt', e), () => promptIOS(s), c => { const r = ios(s, c); ck(); return r; }, 'Console conectado. Comece com: enable'); ck();
  el$('#cl-m', e).onchange = x => labCli(e, +x.target.value);
}

const ROTAS = [
  { d: '10.1.20.15', r: [['0.0.0.0/0', 'Internet'], ['10.0.0.0/8', 'Matriz'], ['10.1.0.0/16', 'Filial Sul'], ['10.1.20.0/24', 'Data center']], c: 3 },
  { d: '10.1.99.4', r: [['0.0.0.0/0', 'Internet'], ['10.0.0.0/8', 'Matriz'], ['10.1.0.0/16', 'Filial Sul'], ['10.1.20.0/24', 'Data center']], c: 2 },
  { d: '172.16.5.200', r: [['0.0.0.0/0', 'Internet'], ['172.16.5.0/25', 'Link A'], ['172.16.5.128/26', 'Link B'], ['172.16.0.0/16', 'Link C']], c: 3 },
  { d: '172.16.5.140', r: [['0.0.0.0/0', 'Internet'], ['172.16.5.0/25', 'Link A'], ['172.16.5.128/26', 'Link B'], ['172.16.0.0/16', 'Link C']], c: 2 },
  { d: '8.8.8.8', r: [['192.168.0.0/16', 'LAN'], ['10.0.0.0/8', 'VPN'], ['0.0.0.0/0', 'Internet']], c: 2 },
  { d: '192.168.10.130', r: [['192.168.10.0/24', 'Switch A'], ['192.168.10.128/25', 'Switch B'], ['192.168.10.128/30', 'Enlace'], ['0.0.0.0/0', 'Internet']], c: 2 }];

const LABS = {
  camadas: { n: 1, t: 'Em que camada isso mora?', d: 'Classifique cada item no modelo OSI.', f(e) {
    const I = mistura([['Cabo partido', 1], ['Endereço MAC', 2], ['Endereço IP', 3], ['Porta TCP 443', 4], ['Switch comum', 2], ['Roteador', 3], ['HTTP', 7], ['Sinal de Wi-Fi fraco', 1], ['Retransmissão de segmento', 4], ['DNS', 7], ['VLAN 802.1Q', 2], ['ICMP (ping)', 3], ['Conector RJ45', 1], ['UDP', 4], ['SMTP', 7]]), N = { 1: 'Física', 2: 'Enlace', 3: 'Rede', 4: 'Transporte', 7: 'Aplicação' }; let i = 0, a = 0;
    const p = m => { if (i >= I.length) { e.innerHTML = `<p><strong>${a} de ${I.length} de primeira.</strong> ${a > 12 ? 'O modelo já é seu mapa.' : 'Releia a tabela das camadas e repita.'}</p><button type="button" class="btn">Jogar de novo</button>`; el$('.btn', e).onclick = () => LABS.camadas.f(e); return; } e.innerHTML = `<p class="mut">${m || 'Item ' + (i + 1) + ' de ' + I.length}</p><p style="font-size:26px;font-weight:600">${I[i][0]}</p><div class="row">${Object.entries(N).map(([k, n]) => `<button type="button" class="btn" data-k="${k}">${k} ${n}</button>`).join('')}</div>`; el$$('[data-k]', e).forEach(b => b.onclick = () => { const c = I[i], ok = +b.dataset.k === c[1]; a += ok; i++; p((ok ? 'Certo: ' : 'Não: ') + c[0] + ` é camada ${c[1]}, ${N[c[1]]}.`); }); }; p(); } },
  viagem: { n: 1, t: 'A viagem do pacote', d: 'Do PC ao servidor web, salto a salto. Em amarelo, o que mudou no caminho.', f(e) {
    let i = 0; const p = () => { const s = VIAGEM.p[i], v = k => `<span class="${s.m.includes(k) ? 'mu' : ''}">${s.h[k]}</span>`;
      e.innerHTML = `<div class="nos">${VIAGEM.nos.map((n, k) => `<div class="${k === s.a ? 'a' : ''}">${n}</div>`).join('')}</div><p style="min-height:104px" aria-live="polite">${inl(s.t)}</p><div class="env"><b>Quadro Ethernet (camada 2)</b><br><span>MAC origem ${v(0)}</span><span>MAC destino ${v(1)}</span><div class="env"><b>Pacote IP (camada 3)</b><br><span>Origem ${v(2)}</span><span>Destino ${v(3)}</span><span>TTL ${v(4)}</span><div class="env"><b>Segmento TCP (camada 4)</b><br><span>Porta origem ${v(5)}</span><span>Porta destino ${v(6)}</span><div class="env"><b>Dados (camada 7)</b><br><span>GET /pedidos, cifrado pelo TLS</span></div></div></div></div><div class="row" style="margin-top:14px"><button type="button" class="btn" data-a ${i ? '' : 'disabled'}>Voltar</button><button type="button" class="btn p" data-b>${i < 4 ? 'Próximo salto' : 'Recomeçar'}</button></div>`;
      el$('[data-a]', e).onclick = () => { i--; p(); }; el$('[data-b]', e).onclick = () => { i = (i + 1) % 5; p(); }; }; p(); } },
  cabo: { n: 1, t: 'Bancada: crimpar um RJ45', d: 'Clique nos fios na ordem do padrão T568B, do pino 1 ao 8.', f(e) {
    const F = [['Branco-laranja', '#ee7c12', 1], ['Laranja', '#ee7c12'], ['Branco-verde', '#1f9d57', 1], ['Azul', '#1f66e0'], ['Branco-azul', '#1f66e0', 1], ['Verde', '#1f9d57'], ['Branco-marrom', '#8f5b34', 1], ['Marrom', '#8f5b34']], bg = f => f[2] ? `repeating-linear-gradient(90deg,#fff 0 12px,${f[1]} 12px 18px)` : f[1]; let n = 0, er = 0; const O = mistura(F);
    e.innerHTML = `<div class="pinos">${F.map((_, i) => `<div>${i + 1}</div>`).join('')}</div><div class="row">${O.map(f => `<button type="button" class="fio" data-i="${F.indexOf(f)}" style="background:${bg(f)}"><span>${f[0]}</span></button>`).join('')}</div><p class="tx" aria-live="polite" style="margin:14px 0 0">Qual fio vai no pino 1?</p>`;
    el$$('.fio', e).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (i !== n) { er++; el$('.tx', e).textContent = `${F[i][0]} não é o pino ${n + 1}. Tente outro.`; return; } const d = el$$('.pinos div', e)[n]; d.style.background = bg(F[i]).replace('90deg', '0deg'); d.innerHTML = `<span style="background:#fff;color:#111;border-radius:3px;padding:0 5px">${n + 1}</span>`; b.style.visibility = 'hidden'; n++; el$('.tx', e).innerHTML = n < 8 ? `Certo. Agora o pino ${n + 1}.` : `<strong>Conector pronto${er ? ` com ${er} erro${er > 1 ? 's' : ''}` : ' sem nenhum erro'}.</strong> Repare que o par verde fica separado, nos pinos 3 e 6, abraçando o azul. Em 100 Mbps só trabalham os pinos 1, 2, 3 e 6. Em 1 Gbps, todos.`; }); } },
  bits: { n: 1, t: 'IP por dentro', d: 'Clique nos bits e mova a máscara. Colorido é rede, sem cor é host.', f(e) {
    let ip = ipN('192.168.10.57'), p = 26;
    e.innerHTML = `<div class="bits">${[0, 1, 2, 3].map(o => `<div class="oct">${[...Array(8)].map((_, b) => `<button type="button" data-b="${o * 8 + b}" aria-label="Bit ${o * 8 + b + 1}, vale ${2 ** (7 - b)}"></button>`).join('')}<output></output></div>`).join('')}</div><p style="margin:18px 0 0"><label>Prefixo <strong class="pf"></strong> <input id="bt-p" type="range" min="8" max="30" value="26" style="width:100%;padding:0"></label></p><label>Ou digite um IP <input id="bt-i" value="192.168.10.57" inputmode="decimal"></label><div class="saida"></div>`;
    const t = () => { el$$('[data-b]', e).forEach(b => { const k = +b.dataset.b; b.textContent = (ip >>> (31 - k)) & 1; b.classList.toggle('r', k < p); }); el$$('output', e).forEach((o, k) => o.textContent = ipS(ip).split('.')[k]); el$('.pf', e).textContent = '/' + p; el$('.saida', e).innerHTML = kv([['Máscara', ipS(mascara(p))], ['Rede', ipS(rede(ip, p))], ['Primeiro host', ipS(rede(ip, p) + 1)], ['Último host', ipS(bcast(ip, p) - 1)], ['Broadcast', ipS(bcast(ip, p))], ['Hosts utilizáveis', (2 ** (32 - p) - 2).toLocaleString('pt-BR')]]); };
    el$$('[data-b]', e).forEach(b => b.onclick = () => { ip = (ip ^ (1 << (31 - b.dataset.b))) >>> 0; el$('#bt-i', e).value = ipS(ip); t(); }); el$('#bt-p', e).oninput = x => { p = +x.target.value; t(); }; el$('#bt-i', e).oninput = x => { const n = ipN(x.target.value); if (n !== null) { ip = n; t(); } }; t(); } },
  subrede: { n: 1, t: 'Treinador de sub-rede', d: 'Questões infinitas, com o raciocínio completo na correção.', f(e) {
    let s = 0, r = +get('sub-rec', 0); const nova = () => { const g = geraSub(); e.innerHTML = `<p class="mut">Sequência: ${s} · Recorde: ${r}</p><p style="font-size:21px">${inl(g.q)}</p><form class="row"><input id="sb-r" autocomplete="off" aria-label="Resposta" inputmode="decimal"><button class="btn p">Conferir</button></form><div class="ex" aria-live="polite"></div>`; const f = el$('form', e), i = el$('input', e); if (nova.ja) i.focus({ preventScroll: true }); nova.ja = 1;
      f.onsubmit = x => { x.preventDefault(); if (f.dataset.ok) return nova(); if (!i.value.trim()) return; const ok = i.value.trim().replace(/^\//, '') === g.a; s = ok ? s + 1 : 0; if (s > r) { r = s; set('sub-rec', r); } f.dataset.ok = 1; i.readOnly = true; el$('button', f).textContent = 'Próxima'; el$('.ex', e).innerHTML = `<p><strong>${ok ? 'Certo.' : 'A resposta é ' + g.a + '.'}</strong> ${g.ex}</p>`; }; }; nova(); } },
  vlsm: { n: 1, t: 'Planejador VLSM', d: 'Informe a rede e quantos hosts cada setor precisa. Ele divide do maior para o menor.', f(e) {
    e.innerHTML = `<div class="row"><label>Rede <input id="vl-r" value="192.168.10.0/24"></label><label>Hosts por setor <input id="vl-h" value="Vendas 60, ADM 25, TI 10, Enlace 2" style="width:min(340px,100%)"></label></div><div class="scroll" style="margin-top:14px"></div>`;
    const c = () => { const o = el$('.scroll', e), m = el$('#vl-r', e).value.trim().match(/^([\d.]+)\/(\d+)$/), b = m && ipN(m[1]), P = m && +m[2]; if (!m || b === null || P < 8 || P > 30) { o.textContent = 'Escreva a rede como 192.168.10.0/24 (prefixo de 8 a 30).'; return; }
      const L = el$('#vl-h', e).value.split(',').map(x => x.trim().match(/^(.*?)\s*(\d+)$/)).filter(Boolean).map(x => [x[1] || 'Setor', +x[2]]).sort((x, y) => y[1] - x[1]); let at = rede(b, P); const fim = bcast(b, P), R = [];
      for (const [n, h] of L) { let q = 30; while (2 ** (32 - q) - 2 < h && q > 1) q--; const ult = at + 2 ** (32 - q) - 1; if (ult > fim) { R.push([n, h, 'não cabe', '', '']); continue; } R.push([n, h, ipS(at) + '/' + q, `${ipS(at + 1)} a ${ipS(ult - 1)}`, ipS(ult)]); at = ult + 1; }
      o.innerHTML = `<table><thead><tr><th>Setor</th><th>Pediu</th><th>Rede</th><th>Hosts</th><th>Broadcast</th></tr></thead><tbody>${R.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`; }; e.oninput = c; c(); } },
  switch: { n: 1, t: 'O switch aprendendo', d: 'Veja a tabela MAC nascer, a inundação acontecer e a VLAN separar tudo.', f: labSwitch },
  rotas: { n: 3, t: 'Para onde vai este pacote?', d: 'Escolha a rota que vence: a de prefixo mais longo.', f(e) {
    let i = 0; const p = () => { const q = ROTAS[i]; e.innerHTML = `<p style="font-size:20px">Destino: <strong>${q.d}</strong></p>${q.r.map((r, k) => `<button type="button" class="op" data-k="${k}"><code>${r[0]}</code> via ${r[1]}</button>`).join('')}<div class="ex" aria-live="polite"></div>`; el$$('.op', e).forEach(b => b.onclick = () => { const k = +b.dataset.k; el$$('.op', e).forEach((o, j) => { o.disabled = true; if (j === q.c) o.classList.add('c'); else if (j === k) o.classList.add('e'); }); const x = q.r.map(([n]) => { const [r, m] = n.split('/'), ok = rede(ipN(q.d), +m) === ipN(r); return `${n} ${ok ? '**contém** o destino' : 'não contém (vai de ' + r + ' a ' + ipS(bcast(ipN(r), +m)) + ')'}`; }).join('; '); el$('.ex', e).innerHTML = `<p>${inl(x)}. Entre as que contêm, vence a mais específica: <strong>${q.r[q.c][0]}</strong>.</p><button type="button" class="btn p">Próximo destino</button>`; el$('.ex .btn', e).onclick = () => { i = (i + 1) % ROTAS.length; p(); }; }); }; p(); } },
  cli: { n: 3, t: 'Linha de comando de switch e roteador', d: 'Cinco missões no estilo Cisco IOS, com objetivos conferidos ao vivo.', f: (e, a) => labCli(e, +a || 0) },
  firewall: { n: 4, t: 'Escreva a política do firewall', d: 'Três missões. A primeira regra que casar decide, de cima para baixo.', f: labFw },
  logs: { n: 4, t: 'Caça no log', d: 'Separe o ataque do ruído em três casos.', f: labLog }
};

/* ---------- chamados: terminal Windows simulado ---------- */
const NOMES0 = { 'www.exemplo.com.br': '203.0.113.80', 'google.com': '142.250.0.100', 'dc01.empresa.local': '192.168.10.10', 'srv-erp.empresa.local': '192.168.10.20', 'srv-arq.empresa.local': '192.168.10.30' };
const REDE0 = { '192.168.10.1': [443], '192.168.10.10': [53, 88, 389, 445], '192.168.10.20': [443, 1433, 3389], '192.168.10.30': [445], '192.168.10.50': [9100], '203.0.113.80': [80, 443], '142.250.0.100': [80, 443], '8.8.8.8': [53, 443], '1.1.1.1': [53, 443] };
function win(tk) {
  const c = { ip: '192.168.10.21', mk: 24, gw: '192.168.10.1', dns: '192.168.10.10', dhcp: '192.168.10.10', mac: '3C-52-82-01-77-AA', host: 'PC-' + tk.quem.split(/[, ]/)[0].normalize('NFD').replace(/[^\w]/g, '').toUpperCase(), rede: { ...REDE0 }, nomes: { ...NOMES0 }, hosts: {}, wan: true, arp: {}, ...tk.pc };
  const gwOk = () => c.gw && rede(ipN(c.gw), c.mk) === rede(ipN(c.ip), c.mk) && c.rede[c.gw] !== undefined, priv = i => /^(192\.168|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(i);
  const alc = i => { if (i === c.ip || i === '127.0.0.1') return 'ok'; if (c.ip.startsWith('169.254')) return 'falha'; if (rede(ipN(i), c.mk) === rede(ipN(c.ip), c.mk)) return c.rede[i] !== undefined && !(c.fora || []).includes(i) ? 'ok' : 'inac'; if (!c.gw) return 'falha'; if (!gwOk()) return 'inac'; if (rede(ipN(i), 24) === ipN('192.168.10.0')) return 'tempo'; return c.rede[i] !== undefined && (priv(i) || c.wan) ? 'ok' : 'tempo'; };
  const dnsOk = () => c.dns && !c.dnsMudo && alc(c.dns) === 'ok' && (c.rede[c.dns] || []).includes(53), nome = h => { h = h.toLowerCase(); if (!h.includes('.')) h += '.empresa.local'; return h; };
  const res = h => ipN(h) !== null ? h : c.hosts[h.toLowerCase()] || (dnsOk() ? c.nomes[nome(h)] : null);
  const cab = f => `\nConfiguração de IP do Windows\n${f ? `\n   Nome do host. . . . . . . . . . : ${c.host}\n   Sufixo DNS primário . . . . . . : empresa.local\n` : ''}\nAdaptador Ethernet Ethernet:\n\n`;
  const ln = (a, b) => '   ' + a.padEnd(32, ' .').slice(0, 32) + ': ' + b + '\n';
  const F = { help: () => 'Comandos: ipconfig [/all /release /renew /flushdns], ping [-f -l N] X, tracert X, nslookup X [servidor], arp -a, route print, netstat -ano, tnc X -Port N, type hosts, w32tm /query /status, whoami, hostname, cls',
    hostname: () => c.host, whoami: () => 'empresa\\' + c.host.slice(3).toLowerCase(), cls: () => null };
  return linha => {
    const w = linha.trim().split(/\s+/), k = (w[0] || '').toLowerCase(), l = linha.toLowerCase().trim(); if (!k) return '';
    if (tk.x) for (const [r, o] of tk.x) if (r.test(l)) return o;
    if (F[k]) return F[k]();
    if (k === 'ipconfig') {
      if (l.includes('/all')) return cab(1) + ln('Endereço Físico', c.mac) + ln('DHCP Habilitado', c.dhcp ? 'Sim' : 'Não') + ln('Endereço IPv4', c.ip + (c.dup ? '(Duplicado)' : '(Preferencial)')) + ln('Máscara de Sub-rede', c.ip.startsWith('169') ? '255.255.0.0' : ipS(mascara(c.mk))) + ln('Gateway Padrão', c.gw || '') + (c.dhcp && !c.ip.startsWith('169') ? ln('Servidor DHCP', c.dhcp) : '') + ln('Servidores DNS', c.dns || '');
      if (l.includes('/flushdns')) return 'Liberação do Cache do DNS Resolver bem-sucedida.';
      if (l.includes('/release')) return c.dhcp ? 'Endereço liberado. Use ipconfig /renew.' : 'O adaptador não está habilitado para DHCP.';
      if (l.includes('/renew')) return !c.dhcp ? 'O adaptador não está habilitado para DHCP.' : c.ip.startsWith('169') ? 'Erro ao renovar a interface Ethernet: não é possível contatar o servidor DHCP.\nTempo limite da solicitação esgotado.' : cab() + ln('Endereço IPv4', c.ip) + ln('Gateway Padrão', c.gw);
      return cab() + ln('Endereço IPv4', c.ip) + ln('Máscara de Sub-rede', c.ip.startsWith('169') ? '255.255.0.0' : ipS(mascara(c.mk))) + ln('Gateway Padrão', c.gw || '');
    }
    if (k === 'ping') {
      const h = w.slice(1).filter((x, i, a) => !x.startsWith('-') && !(a[i - 1] === '-l' || a[i - 1] === '-n'))[0]; if (!h) return 'Uso: ping destino'; const i = res(h); if (!i) return `A solicitação ping não pôde encontrar o host ${h}. Verifique o nome e tente novamente.`;
      const tam = +(l.match(/-l (\d+)/) || [])[1] || 32, r = alc(i); let o;
      if (r === 'ok' && c.mtu && !rede1(i, c) && l.includes('-f') && tam + 28 > c.mtu) o = 'O pacote precisa ser fragmentado, mas a desfragmentação está ativa.';
      else o = r === 'ok' ? `Resposta de ${i}: bytes=${tam} tempo${rede1(i, c) ? '<1ms' : '=14ms'} TTL=${rede1(i, c) ? 128 : 55}` : r === 'falha' ? 'PING: falha na transmissão. Falha geral.' : r === 'inac' ? `Resposta de ${c.ip}: Host de destino inacessível.` : 'Esgotado o tempo limite do pedido.';
      return `\nDisparando ${h}${h !== i ? ` [${i}]` : ''} com ${tam} bytes de dados:\n${(o + '\n').repeat(4)}`;
    }
    if (k === 'tracert') { const i = res(w[w.length - 1]); if (!i || w.length < 2) return 'Não é possível resolver o nome do sistema de destino.'; const r = alc(i); if (r === 'falha') return '  1  Falha geral.'; if (rede1(i, c)) return r === 'ok' ? `  1    <1 ms  ${i}\n\nRastreamento concluído.` : `  1  ${c.ip}  relatórios: Host de destino inacessível.`; if (!gwOk()) return `  1  ${c.ip}  relatórios: Host de destino inacessível.`; return `  1    <1 ms  ${c.gw}\n` + (r === 'ok' ? `  2     6 ms  198.51.100.1\n  3    11 ms  198.51.100.200\n  4    14 ms  ${i}\n\nRastreamento concluído.` : '  2     *        *        *     Esgotado o tempo limite do pedido.\n  3     *        *        *     Esgotado o tempo limite do pedido.\n  4     *        *        *     Esgotado o tempo limite do pedido.'); }
    if (k === 'nslookup') { const h = w[1], sv = w[2] || c.dns; if (!h) return 'Uso: nslookup nome [servidor]'; const si = ipN(sv) === null ? res(sv) : sv, vivo = si && alc(si) === 'ok' && (c.rede[si] || []).includes(53) && !(si === c.dns && c.dnsMudo); if (!vivo) return `DNS request timed out.\n    timeout was 2 seconds.\nServidor:  UnKnown\nAddress:  ${sv || '(nenhum)'}\n\n*** O tempo limite da solicitação para UnKnown expirou`; const n = nome(h), int = si === '192.168.10.10' || si === '10.1.0.8', ext = !int && n.endsWith('empresa.local'), i = ext ? null : c.nomes[n]; return `Servidor:  ${int ? 'dc01.empresa.local' : 'dns.externo'}\nAddress:  ${si}\n\n` + (i ? `Nome:    ${n}\nAddress:  ${i}` : `*** ${si} não encontrou ${n}: Non-existent domain`); }
    if (k === 'arp') { const a = { ...(c.ip.startsWith('169') ? {} : { ...(gwOk() ? { [c.gw]: 'A4-2B-B0-10-00-01' } : {}), ...(alc('192.168.10.10') === 'ok' ? { '192.168.10.10': '00-15-5D-0A-10-10' } : {}) }), ...c.arp }; return `\nInterface: ${c.ip}\n  Endereço IP           Endereço físico       Tipo\n` + (Object.entries(a).map(([i, m]) => '  ' + i.padEnd(22) + m.padEnd(22) + 'dinâmico').join('\n') || '  Nenhuma entrada ARP encontrada.'); }
    if (k === 'route') return `Rotas ativas:\nEndereço de rede      Máscara            Ender. gateway    Interface\n${c.gw ? '0.0.0.0               0.0.0.0            ' + c.gw.padEnd(18) + c.ip + '\n' : ''}${ipS(rede(ipN(c.ip), c.mk)).padEnd(22)}${ipS(mascara(c.mk)).padEnd(19)}No vínculo        ${c.ip}`;
    if (k === 'netstat') return `  Proto  Endereço local         Endereço externo       Estado           PID\n  TCP    0.0.0.0:445            0.0.0.0:0              LISTENING        4\n  TCP    ${c.ip}:51544    192.168.10.30:445      ESTABLISHED      4\n  TCP    ${c.ip}:51602    142.250.0.100:443      TIME_WAIT        0`;
    if (k === 'tnc' || k === 'test-netconnection') { const h = w[1], p = +(l.match(/-port (\d+)/) || [])[1]; if (!h) return 'Uso: tnc destino -Port 443'; const i = res(h); if (!i) return 'AVISO: Falha na resolução de nome de ' + h; const r = alc(i) === 'ok'; if (!p) return `ComputerName  : ${h}\nRemoteAddress : ${i}\nPingSucceeded : ${r ? 'True' : 'False'}`; const t = r && (c.rede[i] || []).includes(p) && !(c.blq || []).includes(i + ':' + p); return (t ? '' : `AVISO: TCP connect to (${i} : ${p}) failed\n`) + `ComputerName     : ${h}\nRemoteAddress    : ${i}\nRemotePort       : ${p}\n${t ? '' : `PingSucceeded    : ${r ? 'True' : 'False'}\n`}TcpTestSucceeded : ${t ? 'True' : 'False'}`; }
    if (k === 'w32tm') return 'Indicador de Salto: 0 (nenhum aviso)\nFonte: dc01.empresa.local\nDeslocamento em relação à fonte: +0,012 s';
    if (/hosts/.test(l) && /^(type|cat|more)/.test(k)) return '# Copyright (c) 1993-2009 Microsoft Corp.\n# localhost name resolution is handled within DNS itself.\n' + Object.entries(c.hosts).map(([h, i]) => i.padEnd(18) + h).join('\n');
    return `'${w[0]}' não é reconhecido como um comando interno ou externo.\nDigite help para ver os comandos disponíveis.`;
  };
}
const rede1 = (i, c) => rede(ipN(i), c.mk) === rede(ipN(c.ip), c.mk);
function chamado(app, i) {
  const t = TICKETS[i]; if (!t) { location.hash = 'chamados'; return; }
  app.innerHTML = `<section class="sec n${t.n}"><div class="w"><a href="#chamados">Todos os chamados</a><h1 style="margin:8px 0 14px">${esc(t.t)}</h1><div class="cena"><p><strong>${esc(t.quem)}:</strong> ${esc(t.txt)}</p></div><div class="duo"><div><div class="tt"></div><div class="chips">${(t.sug || ['ipconfig /all', 'ping 8.8.8.8', 'nslookup www.exemplo.com.br', 'arp -a']).map(c => `<button type="button">${esc(c)}</button>`).join('')}</div><p class="mut sm">Digite help para ver tudo. Seta para cima repete o último comando.</p></div><div><h3 style="margin-bottom:12px">Qual é a causa?</h3><div class="op-s"></div><div class="ex" aria-live="polite"></div></div></div></div></section>`;
  const vai = terminal(el$('.tt', app), () => 'C:\\>', win(t), 'Microsoft Windows [ambiente simulado]');
  el$$('.chips button', app).forEach(b => b.onclick = () => vai(b.textContent));
  const O = mistura(t.op); el$('.op-s', app).innerHTML = O.map((o, k) => `<button type="button" class="op" data-k="${k}">${esc(o)}</button>`).join('');
  el$$('.op', app).forEach(b => b.onclick = () => { const ok = O[+b.dataset.k] === t.op[0]; b.classList.add(ok ? 'c' : 'e'); b.disabled = true; if (ok) { el$$('.op', app).forEach(x => x.disabled = true); set('T-' + t.id, 1); } el$('.ex', app).innerHTML = ok ? `<p><strong>Diagnóstico certo.</strong> ${inl(t.ex)}</p><p>${TICKETS[i + 1] ? `<a class="btn p" href="#chamado-${i + 2}">Próximo chamado</a>` : '<a class="btn p" href="#chamados">Voltar à lista</a>'}</p>` : `<p><strong>As evidências não sustentam isso.</strong> ${inl(t.dica)}</p>`; });
}
