// Nível 2: A rede funcionando.
M({ id: 'm07', n: 7, lv: 2, min: 150, t: 'TCP, UDP e portas', sub: 'Como um único computador mantém dezenas de conversas ao mesmo tempo.',
cena: 'O ERP novo entrou no ar. O fornecedor pediu "libere a 1433 TCP". O ping no servidor funciona e o sistema não conecta. Alguém disse que "se pinga, a rede está boa". Será?',
body: R`
## A porta diz para qual programa

O IP leva o pacote até o computador. A **porta** leva até o programa certo dentro dele. É um número de 0 a 65535.

> Analogia: O IP é o endereço do prédio e a porta é o número do apartamento. Entregar no prédio não basta.

| Faixa | Nome | Uso |
| 0 a 1023 | Bem conhecidas | Serviços padrão: 53, 80, 443 |
| 1024 a 49151 | Registradas | Produtos: 1433 (SQL Server), 3389 (RDP) |
| 49152 a 65535 | Dinâmicas | Porta de origem que o cliente usa por conversa |

Uma conexão é identificada por cinco informações: protocolo, IP e porta de origem, IP e porta de destino. É por isso que duas abas no mesmo site não se misturam: a porta de origem é diferente.

## TCP: garantia de entrega

O **TCP** abre uma conexão, numera os bytes, confirma o recebimento, reenvia o que se perdeu, entrega em ordem e regula a velocidade. Usado quando nada pode faltar: páginas, arquivos, e-mail, banco de dados.

{{seq:tcp}}

As marcas (**flags**) que você verá em capturas:

- **SYN**: quero abrir. **ACK**: confirmo. **FIN**: terminei. **RST**: recuso ou corto agora.

A **janela** é quanto o receptor aceita receber antes de confirmar. Ela cresce enquanto tudo vai bem e encolhe quando há perda. Por isso 1% de perda já derruba bastante a velocidade de uma cópia de arquivo.

## UDP: rapidez sem cerimônia

O **UDP** manda e pronto. Sem conexão, sem confirmação, sem reenvio. Serve para o que não pode esperar (voz, vídeo ao vivo, jogos) ou para perguntas curtas (DNS, DHCP, NTP). Quem precisa de confiabilidade cuida disso na aplicação. É o caso do **QUIC**, base do HTTP/3, que roda sobre UDP 443.

| | TCP | UDP |
| Conexão | Sim, aperto de mão | Não |
| Entrega garantida e em ordem | Sim | Não |
| Cabeçalho | 20 bytes ou mais | 8 bytes |
| Exemplos | HTTPS, RDP, SMB, SQL | DNS, DHCP, voz, NTP |

## As portas que você precisa saber de cor

| Porta | Serviço |
| 22 TCP | SSH, administração segura |
| 25 / 587 TCP | SMTP, entre servidores / envio autenticado |
| 53 UDP e TCP | DNS |
| 67 e 68 UDP | DHCP, servidor e cliente |
| 80 / 443 TCP | HTTP / HTTPS |
| 88 TCP e UDP | Kerberos |
| 123 UDP | NTP, hora |
| 161 e 162 UDP | SNMP, monitoramento |
| 389 / 636 TCP | LDAP / LDAPS |
| 445 TCP | SMB, pastas compartilhadas |
| 514 UDP | Syslog |
| 1433 TCP | SQL Server |
| 3389 TCP e UDP | Área de Trabalho Remota |

A lista completa está em [[Consulta]], e as principais viram cartões de revisão.

## Aberta, fechada ou filtrada

Ao testar uma porta TCP existem três respostas possíveis, e cada uma aponta para um lugar:

1. **SYN-ACK**: aberta. O serviço está ouvindo e o caminho está livre.
2. **RST**: fechada. Você chegou ao servidor, mas **nenhum programa ouve** nessa porta. Olhe o serviço.
3. **Silêncio**: filtrada. Um **firewall** descartou o pacote, ou o destino não existe.

> Pegadinha: O ping usa ICMP, que não tem porta. Ping respondendo não diz nada sobre a 1433. E ping sem resposta também não prova que o servidor caiu, pois muitos firewalls bloqueiam ICMP.

~~~
PS> Test-NetConnection srv-erp -Port 1433

RemoteAddress    : 192.168.10.20
RemotePort       : 1433
PingSucceeded    : True
TcpTestSucceeded : False
~~~

Tradução: camadas 1 a 3 boas, porta sem resposta. Os suspeitos são o firewall do Windows no servidor, um firewall no caminho ou o SQL sem escutar em TCP.

## Quem está usando a porta?

No servidor, [[netstat -ano]] mostra portas e o número do processo (**PID**). No PowerShell:

~~~
Get-NetTCPConnection -LocalPort 1433 -State Listen
Get-Process -Id 4820
~~~

Repare no endereço local: [[0.0.0.0:1433]] aceita conexões de qualquer lugar. [[127.0.0.1:1433]] aceita **só do próprio servidor**, causa comum de "funciona no servidor e não funciona nos PCs".

> Na prática: Abra um site e rode [[netstat -ano]]. Encontre uma linha com :443 em ESTABLISHED, anote o PID e ache o processo no Gerenciador de Tarefas, aba Detalhes.
`,
fey: ['O ping no servidor do ERP responde, mas o Test-NetConnection na porta 1433 dá False. O que está provado, o que não está e quais são os próximos passos?', 'Está provado que cabo, switch, IP e rota funcionam até o servidor. Não está provado nada sobre o serviço. Próximos passos: no servidor, conferir com netstat se algo escuta na 1433 e em qual endereço (0.0.0.0 ou só 127.0.0.1), conferir se o serviço SQL está iniciado com TCP habilitado, verificar a regra de entrada no firewall do Windows e, por fim, os firewalls no caminho.'],
quiz: [
['Ao abrir uma conexão TCP, o servidor responde RST. O que isso indica?', 'O servidor foi alcançado, mas nada escuta naquela porta', 'O servidor está desligado', 'O cabo está rompido em algum ponto até o servidor', 'O nome não foi resolvido', 'RST é uma recusa ativa: alguém respondeu. Se houvesse firewall descartando, seria silêncio.'],
['Qual a ordem do aperto de mão TCP?', 'SYN, SYN-ACK, ACK', 'SYN, ACK, SYN-ACK', 'ACK, SYN, FIN', 'SYN-ACK, SYN, ACK', 'Pedido, aceite com pedido, confirmação.'],
['Por que chamadas de voz usam UDP?', 'Áudio reenviado chegaria tarde demais para ser útil', 'UDP criptografa a conversa', 'UDP garante a ordem dos pacotes sem ocupar a rede', 'UDP tem mais largura de banda', 'Em tempo real, perder um pedaço minúsculo é melhor do que travar esperando.'],
['No servidor, netstat mostra 127.0.0.1:1433 LISTENING. O que os outros PCs vão encontrar?', 'Não conseguem conectar, pois o serviço só aceita conexões locais', 'Conectam normalmente', 'Conectam só se usarem UDP', 'Conectam normalmente, desde que o ping para o servidor responda', 'O serviço está preso ao loopback. Precisa escutar no IP da rede ou em 0.0.0.0.'],
['Qual porta o RDP usa por padrão?', '3389', '443', '22', '1433', '22 é SSH, 443 HTTPS e 1433 SQL Server.'],
['Duas abas do navegador acessam o mesmo site. O que separa as conversas?', 'A porta de origem diferente em cada conexão', 'O IP de destino diferente', 'O MAC diferente', 'A porta de destino diferente', 'Mesmo IP e porta 443 no destino. O cliente usa uma porta dinâmica distinta por conexão.'],
['O servidor não responde ao ping, mas a porta 443 conecta. Conclusão correta?', 'O servidor está no ar e o ICMP provavelmente está bloqueado', 'O servidor está fora do ar', 'O servidor está fora do ar e a porta veio do cache', 'O DNS está falhando', 'Se o TCP abriu, o servidor está vivo. Bloquear ICMP é configuração comum.']],
cards: [['Porta do HTTPS e do HTTP', '443 e 80.'], ['Porta do DNS', '53, UDP e TCP.'], ['Porta do SMB (pastas do Windows)', '445 TCP.'], ['Porta do RDP e do SSH', '3389 e 22.'], ['Portas do Kerberos e do LDAP', '88 e 389 (LDAPS 636).'], ['RST ou silêncio: o que cada um indica?', 'RST: chegou, mas nada escuta na porta. Silêncio: firewall descartou ou destino inexistente.'], ['Comando no PowerShell para testar uma porta', 'Test-NetConnection destino -Port N'], ['O que identifica uma conexão?', 'Protocolo, IP e porta de origem, IP e porta de destino.']] });

M({ id: 'm08', n: 8, lv: 2, min: 150, t: 'DNS: os nomes da rede', sub: 'O serviço que, quando falha, parece que tudo falhou.',
cena: '"A internet caiu para todo mundo." Você testa: ping 8.8.8.8 responde. Ping google.com, não. A internet está de pé. O que caiu foi a agenda de telefones.',
body: R`
## O problema que o DNS resolve

Pessoas lembram nomes, pacotes usam números. O **DNS** traduz [[loja.exemplo.com.br]] em um IP. É um banco de dados distribuído pelo mundo e organizado em árvore, lida **da direita para a esquerda**: a raiz (um ponto invisível no final), depois [[.br]], depois [[com.br]], depois [[exemplo]], depois [[loja]].

O nome completo se chama **FQDN**. [[srv-erp]] é um nome curto. [[srv-erp.empresa.local]] é o FQDN.

## Quem participa

- **Cliente**: o seu PC, que faz a pergunta.
- **Resolvedor recursivo**: vai atrás da resposta por você. Pode ser o servidor da empresa, o da operadora ou um público, como 8.8.8.8 e 1.1.1.1.
- **Servidores autoritativos**: têm a resposta oficial de uma **zona**.

{{seq:dns}}

## Os registros que importam

| Tipo | Para que serve | Exemplo |
| **A** | Nome para IPv4 | loja → 203.0.113.80 |
| **AAAA** | Nome para IPv6 | loja → 2001:db8::80 |
| **CNAME** | Apelido para outro nome | www → loja.exemplo.com.br |
| **MX** | Quem recebe e-mail do domínio | 10 mail.exemplo.com.br |
| **TXT** | Texto livre, muito usado para provar posse e em SPF, DKIM e DMARC | v=spf1 ... |
| **NS** | Quem tem autoridade sobre a zona | ns1.exemplo.com.br |
| **PTR** | O inverso: IP para nome | 203.0.113.80 → loja |
| **SRV** | Onde está um serviço | _ldap._tcp.dc._msdcs.empresa.local |
| **SOA** | Dados administrativos da zona | Número de série, prazos |

O **SRV** é a alma do Active Directory: é por ele que o PC descobre quem é o controlador de domínio.

## TTL e cache

Toda resposta vem com um prazo em segundos, o **TTL**. Até vencer, quem recebeu guarda e reutiliza. Vai trocar o IP de um site? **Baixe o TTL um dia antes** para 300 segundos. Depois da mudança, todos atualizam em minutos.

~~~
ipconfig /displaydns       mostra o cache do Windows
ipconfig /flushdns         limpa o cache
~~~

## A ordem em que o Windows procura

1. É o meu próprio nome?
2. Está no arquivo [[C:\Windows\System32\drivers\etc\hosts]] ou no cache?
3. Pergunta ao servidor DNS configurado.

O arquivo **hosts** vence o DNS. É ótimo para testes e perigoso quando alguém esquece uma linha lá, ou quando um malware escreve uma.

> Pegadinha: O [[nslookup]] pergunta direto ao servidor DNS e **ignora o hosts e o cache**. Se o nslookup traz um IP e o ping usa outro, a diferença está no computador local. No PowerShell, [[Resolve-DnsName]] considera os dois.

## DNS dentro da empresa

O servidor DNS interno conhece os nomes internos e **encaminha** (forwarder) o resto para fora. Por isso, PCs do domínio devem usar **somente os DNS internos**.

> Cuidado: Colocar 8.8.8.8 como DNS secundário nos PCs do domínio parece boa ideia e é armadilha. O secundário não é um "complemento": o Windows passa a usá-lo quando o primeiro demora, e o Google não sabe o que é empresa.local. O resultado são falhas de login intermitentes, difíceis de rastrear.

## Diagnóstico em quatro testes

1. [[ping 8.8.8.8]] responde? A rota para a internet está boa.
2. [[nslookup google.com]] falha? O DNS configurado tem problema.
3. [[nslookup google.com 1.1.1.1]] funciona? Confirmado: o problema é o **seu** servidor DNS, não a internet.
4. [[ipconfig /all]]: o DNS configurado é o que deveria ser?

As respostas também falam:

- **NXDOMAIN** (Non-existent domain): o servidor respondeu que o nome não existe. Erro de digitação ou zona errada.
- **SERVFAIL**: o servidor tentou e falhou.
- **Tempo esgotado**: o servidor nem respondeu.

> Na prática: Rode [[nslookup -type=mx gmail.com]] e [[nslookup -type=txt gmail.com]]. Você está vendo os servidores de e-mail do Gmail e a política SPF dele.
`,
fey: ['Por que "a internet caiu" costuma ser um problema de DNS e como provar isso em menos de um minuto?', 'Porque as pessoas usam nomes. Se o DNS falha, nenhum site abre, embora o caminho esteja perfeito. Para provar: ping em 8.8.8.8 responde, mostrando que há rota. Depois nslookup de um site falha com o DNS configurado e funciona apontando para 1.1.1.1. Isso isola a falha no servidor DNS que o computador usa.'],
quiz: [
['Ping em 8.8.8.8 funciona e ping em google.com diz que não encontrou o host. Qual é o problema?', 'Resolução de nomes (DNS)', 'Gateway padrão ausente', 'Cabo desconectado', 'Servidor do Google fora do ar', 'Se há resposta por IP e não por nome, o caminho está bom e a tradução falhou.'],
['Qual registro diz quem recebe os e-mails de um domínio?', 'MX', 'A', 'CNAME', 'PTR', 'MX aponta o servidor de e-mail, com uma prioridade.'],
['O nslookup traz 203.0.113.80, mas o ping do mesmo nome vai para 10.9.9.9. Onde olhar?', 'No arquivo hosts do computador', 'No servidor DNS autoritativo', 'No roteador da operadora', 'Na tabela MAC do switch', 'O nslookup ignora o hosts. O ping usa a resolução completa do Windows, que consulta o hosts primeiro.'],
['Por que não usar 8.8.8.8 como DNS secundário em PCs do domínio?', 'Ele não conhece os nomes internos e causa falhas intermitentes de login', 'Ele é mais lento e obriga o Windows a desligar o cache de nomes', 'O Windows proíbe misturar servidores', 'Ele só responde consultas IPv6', 'Quando o Windows alterna para o externo, os registros SRV do domínio não são encontrados.'],
['Você vai trocar o IP do site da empresa no sábado. O que fazer na sexta?', 'Reduzir o TTL do registro', 'Apagar o registro A', 'Aumentar o TTL do registro', 'Criar um registro PTR', 'Com TTL baixo, os caches expiram rápido e a mudança é percebida em minutos.'],
['Qual registro o computador usa para achar um controlador de domínio?', 'SRV', 'MX', 'TXT', 'SOA', 'Registros como _ldap._tcp.dc._msdcs apontam os controladores.'],
['A resposta NXDOMAIN significa que:', 'O servidor respondeu e afirmou que o nome não existe', 'O servidor DNS está desligado', 'O firewall bloqueou a porta 53 antes da resposta', 'O cache está cheio', 'Houve resposta. Se o servidor estivesse fora, seria tempo esgotado.']],
cards: [['Registro A, AAAA e CNAME', 'A: nome para IPv4. AAAA: nome para IPv6. CNAME: apelido para outro nome.'], ['O que é TTL no DNS?', 'Prazo em segundos que a resposta pode ficar em cache.'], ['O nslookup consulta o arquivo hosts?', 'Não. Vai direto ao servidor DNS.'], ['Limpar o cache DNS no Windows', 'ipconfig /flushdns'], ['Consulta recursiva e iterativa', 'Recursiva: "me traga a resposta pronta". Iterativa: "me diga o próximo a quem perguntar".'], ['O que faz um forwarder?', 'Servidor para onde o DNS interno encaminha nomes que não conhece.'], ['Registro PTR', 'Tradução inversa: de IP para nome.']] });

M({ id: 'm09', n: 9, lv: 2, min: 120, t: 'DHCP: endereço automático', sub: 'Escopos, reservas, relay e o que fazer quando ninguém recebe IP.',
cena: 'São 40 computadores e uma planilha de IPs que ninguém atualiza desde março. Dois PCs disputam o mesmo endereço e a impressora some toda segunda-feira.',
body: R`
## O que o DHCP entrega

Em vez de configurar máquina por máquina, um servidor empresta endereços. Junto vão as **opções**:

| Opção | O que é |
| 1 | Máscara de sub-rede |
| 3 | Gateway padrão |
| 6 | Servidores DNS |
| 15 | Sufixo de domínio, como empresa.local |
| 51 | Tempo de concessão |
| 66 e 67 | Inicialização pela rede (PXE) e telefones IP |

## A negociação: DORA

**D**iscover, **O**ffer, **R**equest, **A**cknowledge. Quatro mensagens, UDP 67 no servidor e 68 no cliente.

{{seq:dhcp}}

Na **metade** da concessão o cliente renova direto com o servidor. Se ele não responder, tenta com qualquer servidor aos 87,5% do prazo. Por isso, quando um DHCP para, o caos **não é imediato**: quem já tem IP continua. Quem chega ou reinicia a placa fica sem. Esse padrão, "só alguns sem rede, e piora ao longo do dia", é a assinatura de um DHCP parado.

## Montar um bom escopo

- **Escopo**: a faixa que o servidor pode entregar. Ex.: 192.168.10.100 a 192.168.10.200.
- **Exclusão**: pedaço da faixa que ele não pode usar.
- **Reserva**: um IP sempre igual para um MAC. Ideal para impressoras.
- **Tempo de concessão**: 8 dias no escritório, poucas horas em visitantes, onde os aparelhos trocam o tempo todo.

Um desenho simples para um /24: .1 gateway, .2 a .49 infraestrutura e servidores fixos, .50 a .99 reservas de impressoras, .100 a .239 PCs. Documentado, ninguém mais disputa endereço.

~~~
# Windows Server, PowerShell
Install-WindowsFeature DHCP -IncludeManagementTools
Add-DhcpServerInDC -DnsName dc01.empresa.local -IPAddress 192.168.10.10
Add-DhcpServerv4Scope -Name "ADM" -StartRange 192.168.10.100 -EndRange 192.168.10.239 -SubnetMask 255.255.255.0
Set-DhcpServerv4OptionValue -ScopeId 192.168.10.0 -Router 192.168.10.1 -DnsServer 192.168.10.10 -DnsDomain empresa.local
~~~

O segundo comando **autoriza** o servidor no Active Directory. Sem isso, um DHCP do Windows que pertence ao domínio não entrega endereço.

## Uma rede por VLAN e um servidor só: relay

O Discover é broadcast, e broadcast não atravessa roteador. Com cinco VLANs, você precisaria de cinco servidores? Não. O **DHCP relay** no gateway de cada VLAN recebe o broadcast e o repassa em unicast ao servidor. Ele também informa de qual rede veio o pedido, e assim o servidor escolhe o escopo certo.

~~~
interface vlan 20
 ip helper-address 192.168.10.10
~~~

VLAN nova sem IP automático enquanto as outras funcionam? Verifique primeiro o **relay** e depois se existe um **escopo** para aquela rede.

## Quando dá errado

| Sintoma | Suspeitos |
| Todos os novos com 169.254 | Serviço parado, servidor fora, VLAN errada, relay ausente |
| Só um PC com 169.254 | Cabo, porta, VLAN da porta, placa |
| Novos sem IP e antigos funcionando | Escopo cheio |
| IPs de outra faixa aparecendo | **DHCP clandestino** (rogue) |
| Aviso de conflito de IP | IP fixo digitado dentro da faixa do escopo |

> Cuidado: Um roteador doméstico ligado na LAN pela porta errada responde DHCP mais rápido que o seu servidor e entrega o gateway dele. Os PCs param em grupos aleatórios. Descubra com [[ipconfig /all]] olhando "Servidor DHCP". A prevenção é o **DHCP snooping** no switch, que você vai configurar no módulo 14.

> Na prática: Rode [[ipconfig /all]] e anote "Concessão Obtida" e "Concessão Expira". Calcule quando o seu PC vai tentar renovar. Quando concluir esta aula, o seu primeiro chamado aparece como próximo passo.
`,
fey: ['O servidor DHCP parou às 9h. Por que às 10h só três pessoas reclamaram e às 17h já são vinte?', 'Quem já tinha concessão continua usando o IP até o prazo acabar. No começo só sentem os que ligaram a máquina, reconectaram ou tinham a concessão perto do fim. Com o tempo, mais concessões vencem e mais máquinas reiniciam sem conseguir renovar, então o número cresce ao longo do dia.'],
quiz: [
['Qual é a ordem das mensagens DHCP?', 'Discover, Offer, Request, Acknowledge', 'Request, Offer, Discover, Acknowledge', 'Offer, Discover, Acknowledge, Request', 'Discover, Request, Offer, Acknowledge', 'DORA.'],
['PCs antigos funcionam e os novos ficam em 169.254. O serviço DHCP está no ar. O que verificar?', 'Se o escopo ainda tem endereços livres', 'Se o DNS externo responde', 'Se a internet está lenta', 'Se o antivírus está atualizado', 'Escopo esgotado é o caso clássico: quem tem, mantém. Quem chega, não recebe.'],
['A VLAN 20 não recebe IP, mas a VLAN 10, onde está o servidor, recebe. O que provavelmente falta?', 'DHCP relay (ip helper-address) no gateway da VLAN 20', 'Um registro PTR da VLAN 20 na zona reversa do DNS', 'Aumentar o tempo de concessão', 'Trocar o cabo do servidor', 'O broadcast não sai da VLAN. O relay leva o pedido até o servidor.'],
['Como garantir que a impressora tenha sempre o mesmo IP, com gestão centralizada?', 'Criar uma reserva para o MAC dela', 'Diminuir a concessão do escopo', 'Colocar a impressora em outra máscara', 'Desativar o DHCP da rede', 'A reserva amarra IP e MAC no servidor, sem configurar nada no equipamento.'],
['Alguns PCs recebem gateway 192.168.0.1, que não é da empresa. O que está acontecendo?', 'Há um servidor DHCP não autorizado na rede', 'O servidor DNS está desatualizado', 'O escopo está cheio', 'A concessão expirou', 'Normalmente é um roteador doméstico plugado na LAN.'],
['Em que momento o cliente tenta renovar a concessão pela primeira vez?', 'Na metade do prazo', 'Um minuto antes de vencer', 'Só depois de vencer', 'A cada cinco minutos', 'Aos 50% renova com o mesmo servidor e aos 87,5% tenta qualquer um.'],
['Por que usar concessão curta na rede de visitantes?', 'Os aparelhos trocam muito e os endereços voltam logo para uso', 'Para a conexão ficar mais rápida', 'Para bloquear visitantes mal-intencionados', 'Porque celulares não aceitam concessões longas', 'Com 8 dias, cada celular que passou por lá seguraria um IP por mais de uma semana.']],
cards: [['O que é DORA?', 'Discover, Offer, Request, Acknowledge: a negociação do DHCP.'], ['Portas do DHCP', 'UDP 67 no servidor e 68 no cliente.'], ['O que faz o DHCP relay?', 'Leva o pedido em broadcast de uma VLAN até um servidor em outra rede, em unicast.'], ['Reserva x exclusão', 'Reserva: IP fixo para um MAC. Exclusão: endereços que o servidor não entrega.'], ['Opções 3 e 6 do DHCP', '3: gateway padrão. 6: servidores DNS.'], ['O que é rogue DHCP?', 'Servidor DHCP não autorizado entregando configuração errada. Prevenção: DHCP snooping.']] });

M({ id: 'm10', n: 10, lv: 2, min: 150, t: 'Web, e-mail, arquivos e hora', sub: 'Os serviços de aplicação que sustentam o dia de uma empresa.',
cena: 'Na mesma manhã: o site mostra "conexão não segura", os e-mails da empresa caem no spam dos clientes e um PC não consegue logar porque o relógio está errado.',
body: R`
## HTTP: pedido e resposta

O navegador envia um **método** e um caminho. O servidor devolve um **código** e o conteúdo.

| Código | Família | Exemplos que você vai ver |
| 2xx | Deu certo | 200 OK |
| 3xx | Vá para outro lugar | 301 permanente, 302 temporário |
| 4xx | O pedido tem problema | 401 sem login, 403 proibido, 404 não existe, 429 pedidos demais |
| 5xx | O servidor falhou | 500 erro interno, 502 e 504 falha entre servidores, 503 indisponível |

Para quem cuida de infraestrutura, receber **qualquer código** já é uma boa notícia: rede, porta e servidor web estão vivos. Um 502 ou 504 indica que o **proxy** ou balanceador respondeu, mas o sistema por trás dele não.

## HTTPS: HTTP dentro do TLS

O **TLS** entrega três garantias: **confidencialidade** (ninguém lê), **integridade** (ninguém altera) e **autenticidade** (é mesmo aquele site).

{{seq:tls}}

O **certificado** diz "esta chave pública pertence a este nome", assinado por uma autoridade em que o sistema confia. Os erros mais comuns:

- **Vencido**: ninguém renovou. Monitore as datas.
- **Nome não confere**: acessou por IP ou por um nome fora do certificado.
- **Autoridade desconhecida**: certificado autoassinado ou cadeia intermediária não instalada.
- **Data errada no PC**: com o relógio em 2019, todo certificado parece inválido.

> Pegadinha: O cadeado prova que a conexão é cifrada e que o nome confere. **Não prova que o site é honesto.** Páginas falsas também têm certificado válido para o domínio falso delas.

## E-mail: três protocolos e três provas

**SMTP** envia: porta 25 entre servidores, 587 (ou 465) do usuário para o servidor. **IMAP** (993) lê mantendo tudo no servidor. **POP3** (995) baixa para o computador.

O SMTP nasceu sem checar remetente. Para isso existem três registros **TXT** no DNS:

| Registro | Pergunta que responde |
| **SPF** | Este servidor pode enviar em nome do meu domínio? |
| **DKIM** | A mensagem foi assinada pelo domínio e não foi alterada? |
| **DMARC** | Se SPF e DKIM não conferem com o remetente visível, o que fazer? none, quarantine ou reject |

E-mail da empresa no spam? Comece por esses três. Causa típica: contrataram uma ferramenta de marketing e ninguém a incluiu no SPF.

## Arquivos: SMB e os primos

- **SMB** (445): pastas e impressoras do Windows, no formato [[\\srv-arq\vendas]]. Mantenha o **SMBv1 desligado**: foi por falhas nele que o WannaCry se espalhou em 2017.
- **NFS**: equivalente comum no Linux.
- **FTP** (21): sem cifra, senha em texto puro. Substitua por **SFTP** (sobre SSH, porta 22) ou FTPS.

Em uma pasta do Windows valem duas permissões ao mesmo tempo, a do **compartilhamento** e a **NTFS**. Pela rede, vence a **mais restritiva**. O costume é deixar o compartilhamento amplo para usuários autenticados e controlar tudo no NTFS, por grupos.

## Acesso remoto

- **RDP** (3389): tela do Windows. Nunca exposto direto à internet. Use VPN ou um gateway de RDP, com MFA.
- **SSH** (22): linha de comando cifrada em Linux, switches e firewalls.
- **Telnet** (23): sem cifra. Serve só como lembrança do que não usar.

## NTP: a hora certa sustenta a segurança

O **NTP** (UDP 123) mantém os relógios iguais. Parece detalhe, mas:

- o **Kerberos** recusa logins com mais de 5 minutos de diferença;
- certificados têm data de validade;
- logs com horários diferentes não permitem reconstruir um incidente.

No domínio, os PCs seguem o controlador de domínio, e o principal deles (emulador PDC) segue uma fonte confiável, como o [[NTP.br]].

~~~
w32tm /query /status       de quem estou pegando a hora e qual o desvio
w32tm /resync              sincronizar agora
~~~

## Proxy e balanceador

**Proxy** sai para a internet em nome dos usuários, filtrando e registrando. **Proxy reverso** fica na frente dos servidores e recebe por eles, cuidando de TLS e escondendo a estrutura interna. **Balanceador de carga** distribui pedidos entre vários servidores e tira da fila quem não responde.

> Na prática: Clique no cadeado de um site, abra o certificado e encontre emissor, validade e nomes cobertos. Depois rode [[curl -I https://www.google.com]] no terminal e leia o código de resposta.
`,
fey: ['Os e-mails da empresa começaram a cair no spam depois que o marketing contratou uma ferramenta de disparo. O que você verifica e por quê?', 'Verifico os registros TXT do domínio. O SPF lista quem pode enviar em nome dele, e a ferramenta nova provavelmente não está lá. Confiro se o DKIM da ferramenta foi publicado, para as mensagens saírem assinadas, e a política DMARC, que diz ao destinatário o que fazer quando nada confere. Corrijo SPF e DKIM e acompanho os relatórios do DMARC.'],
quiz: [
['Um site responde 502 Bad Gateway. O que isso sugere?', 'O proxy respondeu, mas o servidor por trás dele falhou', 'O computador do usuário está sem IP', 'O nome do site não foi resolvido pelo servidor DNS', 'O usuário não tem permissão', 'Códigos 5xx vêm do lado do servidor. 502 indica falha na comunicação entre o proxy e a aplicação.'],
['O cadeado no navegador garante que:', 'A conexão é cifrada e o nome confere com o certificado', 'O site pertence a uma empresa idônea', 'O site não tem vírus', 'O computador do usuário está protegido', 'Golpistas obtêm certificados válidos para os domínios deles. O cadeado não julga honestidade.'],
['Qual registro define o que fazer com e-mails que falham em SPF e DKIM?', 'DMARC', 'MX', 'PTR', 'SRV', 'DMARC publica a política: none, quarantine ou reject.'],
['Permissão de compartilhamento: leitura. Permissão NTFS: controle total. Pela rede o usuário tem:', 'Leitura', 'Controle total', 'Nenhum acesso', 'Gravação sem exclusão', 'Pela rede vale a combinação mais restritiva.'],
['Um PC com relógio 20 minutos atrasado não loga no domínio. Por quê?', 'O Kerberos rejeita diferença maior que 5 minutos', 'O DHCP recusou a renovação', 'O DNS só responde em horário comercial', 'O SMB exige horário de verão', 'Os tíquetes carregam horário para impedir reutilização por terceiros.'],
['Qual a troca correta para deixar de usar FTP?', 'SFTP, que roda sobre SSH', 'Telnet, que é mais leve', 'TFTP, que é mais novo', 'SMBv1, que é nativo do Windows', 'SFTP cifra credenciais e dados.'],
['O certificado do servidor interno aparece como "autoridade desconhecida". Causa típica?', 'Certificado autoassinado ou de uma CA que o PC não confia', 'Certificado vencido há um dia', 'Porta 443 bloqueada entre o PC e o servidor interno', 'Falta de registro MX', 'O sistema só confia em cadeias que terminam em uma autoridade instalada no repositório dele.']],
cards: [['Famílias de códigos HTTP', '2xx certo, 3xx redirecionamento, 4xx erro no pedido, 5xx erro no servidor.'], ['SPF, DKIM e DMARC', 'SPF: quem pode enviar. DKIM: assinatura. DMARC: o que fazer se falhar.'], ['Compartilhamento x NTFS pela rede', 'Vence a permissão mais restritiva.'], ['Tolerância de horário do Kerberos', '5 minutos.'], ['Portas do IMAP, POP3 e envio SMTP seguros', '993, 995 e 587 (ou 465).'], ['Proxy x proxy reverso', 'Proxy: sai pelos usuários. Reverso: recebe pelos servidores.'], ['As três garantias do TLS', 'Confidencialidade, integridade e autenticidade.']] });

M({ id: 'm11', n: 11, lv: 2, min: 120, t: 'Wi-Fi profissional', sub: 'Canais, cobertura, segurança e por que mais potência piora.',
cena: 'A sala de reunião tem três barrinhas de sinal e a chamada trava. O diretor sugere "comprar um roteador mais forte". Você precisa explicar por que isso não resolve.',
body: R`
## Rádio é um meio compartilhado

No cabo com switch, cada um tem a sua via. No Wi-Fi, todos no mesmo canal **dividem o ar** e falam **um de cada vez**. Um aparelho lento, longe do AP, ocupa mais tempo para enviar o mesmo dado e atrasa todos.

> Analogia: É uma sala de reunião em que só uma pessoa fala por vez. Falar mais alto não faz a reunião andar mais rápido, e ainda atrapalha a sala ao lado.

## As três faixas

| Faixa | Alcance | Velocidade | Observação |
| **2,4 GHz** | Maior | Menor | Só 3 canais sem sobreposição: **1, 6 e 11**. Micro-ondas e Bluetooth interferem |
| **5 GHz** | Médio | Alta | Muitos canais. Alguns exigem ceder a vez a radares (DFS) |
| **6 GHz** | Menor | Muito alta | Wi-Fi 6E e 7, faixa mais limpa |

Frequência mais alta atravessa menos parede. Isso é bom em escritório cheio: a sala vizinha interfere menos.

| Nome | Padrão | Faixas |
| Wi-Fi 4 | 802.11n | 2,4 e 5 |
| Wi-Fi 5 | 802.11ac | 5 |
| Wi-Fi 6 e 6E | 802.11ax | 2,4 e 5; 6E inclui 6 |
| Wi-Fi 7 | 802.11be | 2,4, 5 e 6 |

## Canal e largura

Canal mais **largo** (40, 80, 160 MHz) dá mais velocidade e deixa menos canais disponíveis. Em empresa, prefira **20 MHz em 2,4 GHz** e **40 MHz em 5 GHz** (ou 20, com muitos APs). APs vizinhos devem usar **canais diferentes**. Canal 3 "porque está vazio" é erro: ele atrapalha o 1 e o 6 ao mesmo tempo.

## Sinal não é qualidade

- **RSSI**: força do sinal, em dBm negativos. Quanto mais perto de zero, melhor. Para voz e vídeo, busque **−67 dBm ou melhor**. Abaixo de −75, espere problemas.
- **SNR**: diferença entre sinal e ruído. Acima de 25 dB é confortável.
- **Ocupação do canal**: quanto do tempo o ar está em uso. Sinal cheio em canal lotado continua ruim.

Por que mais potência não resolve? O AP grita e chega ao celular, mas o celular, com a bateria e a antena dele, **não consegue responder com a mesma força**. Você vê barrinhas cheias e a volta falha. A solução é **mais APs com potência menor**.

## Roaming e SSID

**SSID** é o nome da rede. **BSSID** é o MAC do rádio de cada AP. Com o mesmo SSID em vários APs, o aparelho pula de um para outro, e **quem decide é o aparelho**. Se ele insiste em um AP distante, é o **sticky client**. Potência ajustada e os recursos 802.11k, v e r ajudam.

Cada SSID gasta ar com anúncios. Três ou quatro bastam: corporativo, visitantes, dispositivos.

## Segurança

| Modo | Situação |
| Aberto, WEP, WPA | Não use |
| **WPA2-Personal** | Uma senha para todos. Aceitável em casa, com senha longa |
| **WPA3-Personal** | Resiste a adivinhação da senha fora da rede |
| **WPA2/WPA3-Enterprise** | Cada pessoa com sua identidade, via 802.1X e RADIUS. É o da empresa |

Com senha única, um funcionário desligado continua com acesso até alguém trocar a senha de todos os aparelhos. Com **Enterprise**, você desativa uma conta e pronto.

A rede de **visitantes** vai em VLAN própria, com saída só para a internet e **isolamento de clientes**. Esconder o SSID e filtrar MAC não são segurança: ambos aparecem em qualquer captura.

> Cuidado: **Evil twin** é um AP falso com o nome da sua rede. No modo Enterprise, o aparelho deve **validar o certificado** do servidor RADIUS. Sem isso ele entrega a credencial ao impostor.

## Diagnóstico

~~~
netsh wlan show interfaces          canal, sinal, velocidade e BSSID atuais
netsh wlan show networks mode=bssid redes vizinhas e canais
netsh wlan show wlanreport          relatório completo em HTML
~~~

1. Teste no **cabo**. Se também trava, não é Wi-Fi.
2. Veja sinal, faixa e canal do aparelho.
3. Um aparelho ou todos? Um lugar ou todos?
4. Compare antes e depois de chegar perto do AP.

> Na prática: Rode [[netsh wlan show networks mode=bssid]] e conte quantas redes vizinhas estão nos canais 1, 6 e 11. Descubra o mais livre no seu prédio. Se o seu PC só usa cabo, faça com um aplicativo analisador no celular.
`,
fey: ['O diretor quer trocar o AP por um "mais potente" porque a sala de reunião trava com sinal cheio. O que você explica e propõe?', 'O Wi-Fi é uma conversa de mão dupla em um meio compartilhado. Um AP mais forte chega ao celular, mas o celular não responde com a mesma força, e ainda interfere nos vizinhos. Sinal cheio com travamento indica canal ocupado ou interferência. Proponho medir a ocupação e o sinal, mover os aparelhos para 5 GHz, separar canais e, se faltar cobertura, colocar um AP a mais na sala com potência menor.'],
quiz: [
['Quais canais de 2,4 GHz não se sobrepõem, com 20 MHz de largura?', '1, 6 e 11', '1, 2 e 3', '3, 7 e 10', '1, 5 e 8', 'Canais de 2,4 GHz têm 5 MHz de distância. São necessários 5 canais de intervalo.'],
['Qual destes sinais é o melhor?', '−52 dBm', '−67 dBm', '−75 dBm', '−88 dBm', 'Em dBm negativos, o mais próximo de zero é o mais forte.'],
['Por que aumentar a potência do AP pode não ajudar?', 'O celular não consegue responder com a mesma força', 'O AP consome mais banda da internet', 'O DHCP limita a potência', 'O WPA2 bloqueia sinais fortes', 'O enlace depende dos dois sentidos. O lado fraco é o aparelho.'],
['Um funcionário foi desligado. Em qual cenário basta desativar a conta dele para cortar o Wi-Fi?', 'WPA2 ou WPA3 Enterprise com RADIUS', 'WPA2-Personal com senha longa', 'Rede com SSID oculto', 'Rede com filtro de MAC', 'No Enterprise cada pessoa tem a própria credencial.'],
['Chamadas travam no Wi-Fi e também no cabo da mesma sala. O que isso indica?', 'O problema provavelmente não é o Wi-Fi', 'O canal precisa ser trocado', 'O SSID está duplicado', 'A senha do Wi-Fi é fraca', 'Se o cabo sofre igual, a causa é comum aos dois: enlace, internet ou serviço.'],
['O que melhor protege a rede interna de visitantes?', 'VLAN separada, com saída só para a internet', 'SSID oculto', 'Senha trocada uma vez por ano', 'Potência reduzida no AP', 'Separar a rede impede o acesso mesmo a quem está conectado.'],
['Quem decide mudar de um AP para outro no roaming?', 'O aparelho do usuário', 'O servidor DHCP', 'O roteador da operadora', 'O AP com maior potência', 'A infraestrutura pode sugerir, mas a decisão é do cliente.']],
cards: [['Canais sem sobreposição em 2,4 GHz', '1, 6 e 11.'], ['Sinal mínimo recomendado para voz e vídeo', '−67 dBm.'], ['SSID x BSSID', 'SSID: nome da rede. BSSID: MAC do rádio de um AP específico.'], ['O que é evil twin?', 'AP falso com o mesmo nome da rede legítima.'], ['Personal x Enterprise', 'Personal: uma senha para todos. Enterprise: identidade individual via 802.1X e RADIUS.'], ['Comando para ver sinal e canal no Windows', 'netsh wlan show interfaces']] });

M({ id: 'm12', n: 12, lv: 2, min: 180, t: 'Método de diagnóstico', sub: 'Parar de tentar coisas e começar a provar coisas.',
cena: 'Chamado aberto há três dias, com quatro técnicos e doze tentativas anotadas: "reiniciei", "troquei o cabo", "formatei". Nenhum deles escreveu uma hipótese.',
body: R`
## Sete passos que evitam três dias perdidos

1. **Identifique o problema.** O que exatamente falha, para quem, desde quando, o que mudou?
2. **Formule uma hipótese.** Comece pelo óbvio e escreva-a.
3. **Teste a hipótese.** Um teste que possa provar que você está **errado**.
4. **Planeje a correção** e pense no efeito colateral.
5. **Aplique**, ou escale para quem pode aplicar.
6. **Verifique com o usuário** e previna a repetição.
7. **Documente** causa, evidência e solução.

> Pegadinha: Mude **uma coisa por vez**. Se você troca o cabo, reinicia o switch e altera o DNS juntos e volta a funcionar, você não sabe o que resolveu. Na próxima vez, começa do zero.

## Três perguntas que valem mais que dez comandos

- **Um ou vários?** Um só: PC, cabo, porta, conta. Vários: switch, VLAN, servidor, link.
- **O que eles têm em comum?** Mesma sala, mesmo switch, mesma VLAN, mesmo sistema?
- **O que mudou?** Atualização, mudança de sala, senha, equipamento novo.

## A escada de testes

Rode nesta ordem e pare no primeiro que falhar:

| Teste | Se falhar, olhe |
| [[ipconfig /all]] | IP 169.254, máscara, gateway, DNS |
| [[ping 127.0.0.1]] | TCP/IP do próprio Windows (raro) |
| ping no gateway | Cabo, porta, VLAN, IP |
| ping 8.8.8.8 | Roteador, link, operadora |
| [[nslookup]] de um site | Servidor DNS |
| [[tnc servidor -Port N]] | Firewall ou serviço parado |
| Abrir a aplicação | Login, licença, aplicação |

## Ler o que o ping responde

- **Host de destino inacessível**, vindo do **seu próprio IP**: seu PC fez ARP e ninguém respondeu. Problema local.
- **Host de destino inacessível**, vindo de um **roteador**: ele não tem rota.
- **Esgotado o tempo limite**: o pacote saiu e nada voltou. Firewall, destino desligado ou rota de volta ausente.
- **Falha geral**: o PC nem conseguiu enviar. Sem IP válido ou sem rota.
- **TTL expirado em trânsito**: laço de roteamento.

Esquecer a **rota de volta** é erro clássico. O pacote chega ao servidor, mas ele não sabe devolver. Do seu lado parece que nunca chegou.

## Tracert sem conclusões precipitadas

O [[tracert]] envia pacotes com TTL 1, 2, 3… e cada roteador que descarta se identifica. Leia assim:

- Asteriscos em **um** salto, com os seguintes respondendo: aquele roteador só não responde ICMP. **Não é defeito.**
- Asteriscos **do salto X até o fim**: o problema está em X ou logo depois.
- Latência que sobe em um salto e **continua alta** nos seguintes: congestionamento real ali. Se só aquele sobe, ignore.

O [[pathping]] faz o mesmo medindo perda por salto durante alguns minutos.

## Wireshark: a verdade está no fio

Quando os testes não fecham, capture. Filtros que resolvem a maioria dos casos:

~~~
ip.addr == 192.168.10.20              só esta máquina
tcp.port == 1433                      só este serviço
dns                                   consultas e respostas
dhcp                                  negociação de IP
tcp.flags.syn == 1 && tcp.flags.ack == 0    tentativas de conexão
tcp.analysis.retransmission           reenvios
~~~

O que procurar:

- **SYN repetido sem resposta**: firewall descartando ou destino fora.
- **SYN seguido de RST**: porta fechada.
- **Muitas retransmissões**: perda no caminho.
- **Pergunta rápida e resposta lenta do servidor**: a rede está boa, o servidor é que demora.

Essa última é ouro: encerra com evidência a discussão "é rede" contra "é sistema".

> Cuidado: Uma captura pode conter senhas e dados pessoais. Capture só em redes em que você tem autorização, filtre o necessário e guarde o arquivo com cuidado.

## O chamado bem escrito

~~~
Sintoma: 12 usuários do 2º andar sem acesso ao ERP desde 9h10.
Escopo: só a VLAN 20. VLAN 10 normal.
Evidência: IP e gateway ok. Ping em 10.1.30.8 ok. TCP 1433 sem resposta.
Hipótese: regra de firewall alterada na mudança de ontem à noite.
Teste: da VLAN 10 a porta 1433 abre.
Ação: regra 14 corrigida com a origem 10.1.20.0/24.
Validação: usuária Marina emitiu pedido às 9h52.
Prevenção: incluir teste da porta 1433 no roteiro de mudanças.
~~~

Compare com "arrumei o firewall". O primeiro mostra um profissional de infraestrutura.

> Na prática: Ao concluir esta aula, cinco chamados aparecem como próximo passo. Resolva sem olhar os comandos sugeridos. Para cada um, escreva a hipótese antes de clicar no diagnóstico.
`,
fey: ['Uma usuária diz que "o sistema está fora". Descreva as suas três primeiras perguntas e os três primeiros testes, com o motivo de cada um.', 'Perguntas: é só com você ou com outros (define o escopo), desde quando e o que mudou (aponta a causa), qual a mensagem exata (mostra a camada). Testes: ipconfig /all para ver se o endereço é válido, ping no servidor para dividir o problema entre rede e serviço, e Test-NetConnection na porta do sistema para separar firewall ou serviço de um erro da aplicação.'],
quiz: [
['Qual a primeira pergunta útil em um chamado de rede?', 'Afeta uma pessoa ou várias?', 'O computador já foi formatado?', 'Qual é a marca do cabo?', 'O usuário tentou outro navegador?', 'O escopo separa problema local de problema de infraestrutura e poupa testes.'],
['O ping responde "Host de destino inacessível" a partir do IP do próprio PC. O que isso significa?', 'O PC não obteve resposta ARP do destino ou do gateway', 'A operadora está sem rota até a rede do destino', 'O servidor recusou a porta', 'O DNS retornou NXDOMAIN', 'A mensagem veio de você mesmo: ninguém respondeu na rede local.'],
['No tracert, o salto 4 mostra asteriscos e do 5 em diante responde normalmente. Conclusão?', 'O roteador do salto 4 só não responde a esse tipo de pacote', 'O link está rompido no salto 4 e a rota é instável', 'Há um laço no salto 4', 'O DNS falhou no salto 4', 'Se os saltos seguintes respondem, o tráfego está passando pelo 4.'],
['No Wireshark você vê SYN repetidos e nenhuma resposta. A causa mais provável é:', 'Firewall descartando ou destino fora do ar', 'Porta fechada no servidor', 'Certificado vencido', 'Senha incorreta', 'Porta fechada responderia RST. Silêncio indica descarte.'],
['Por que mudar uma coisa de cada vez?', 'Para saber qual mudança resolveu e poder repetir ou desfazer', 'Porque o Windows não aceita duas mudanças', 'Para o chamado demorar mais', 'Porque o usuário precisa aprovar cada uma antes do teste', 'Sem isolar a variável não há causa conhecida, só coincidência.'],
['Captura mostra o pedido chegando ao servidor em 2 ms e a resposta saindo dele 9 segundos depois. Onde está a lentidão?', 'No servidor ou na aplicação', 'No cabo do usuário', 'No Wi-Fi', 'No servidor DNS', 'A rede entregou rápido. Quem demorou para produzir a resposta foi o servidor.'],
['Só a VLAN 20 perdeu acesso ao ERP, um dia depois de uma mudança no firewall. Melhor próximo passo?', 'Comparar a regra que atende a VLAN 20 com a de uma VLAN que funciona', 'Reiniciar os switches do andar para limpar as tabelas MAC e ARP', 'Trocar os cabos do 2º andar', 'Reinstalar o ERP nos PCs', 'Use o que mudou e a comparação entre quem funciona e quem não funciona.']],
cards: [['Os sete passos do diagnóstico', 'Identificar, formular hipótese, testar, planejar, aplicar, verificar, documentar.'], ['"Esgotado o tempo limite" no ping', 'O pacote saiu e nada voltou: firewall, destino fora ou rota de volta ausente.'], ['"Falha geral" no ping', 'O PC nem conseguiu enviar: sem IP válido ou sem rota.'], ['Filtro do Wireshark para uma máquina', 'ip.addr == 192.168.10.20'], ['SYN sem resposta x SYN com RST', 'Sem resposta: descarte ou destino fora. RST: porta fechada.'], ['O que faz o pathping?', 'Tracert com medição de perda por salto.']] });
