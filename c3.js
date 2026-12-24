// Nível 3: Infraestrutura.
M({ id: 'm13', n: 13, lv: 3, min: 180, t: 'VLANs e trunk', sub: 'Várias redes separadas dentro dos mesmos switches.',
cena: 'Financeiro, vendas, câmeras e visitantes estão todos na mesma rede. Um celular de visitante aparece na lista de dispositivos do servidor. Comprar um switch por setor não cabe no orçamento.',
body: R`
## Um switch físico, vários switches lógicos

**VLAN** divide um switch em redes isoladas. Portas da VLAN 10 só falam com portas da VLAN 10, como se fossem aparelhos diferentes. Cada VLAN é um **domínio de broadcast** e, na prática, **uma sub-rede IP**. Memorize a trinca: **uma VLAN, uma sub-rede, um gateway**.

Volte ao simulador, agora com foco nas VLANs. Ponha A e B na 10, C e D na 20 e envie um broadcast.

{{lab:switch}}

## Porta de acesso e porta trunk

- **Access**: pertence a uma VLAN. É onde vai o PC, que nem sabe que VLAN existe.
- **Trunk**: carrega várias VLANs no mesmo cabo. Usada entre switches, até o roteador, até APs com vários SSIDs e até servidores de virtualização.

No trunk, o switch acrescenta ao quadro uma etiqueta de 4 bytes do padrão **802.1Q**, com o número da VLAN (1 a 4094). O outro lado lê a etiqueta e sabe a quem entregar.

> Analogia: O trunk é um elevador que atende todos os andares. Cada pessoa leva um crachá com o número do andar. Sem crachá, ninguém sabe onde ela desce.

A **VLAN nativa** é a que passa pelo trunk **sem etiqueta**. As duas pontas precisam combinar, senão o tráfego de uma VLAN cai em outra. Boa prática: usar como nativa uma VLAN sem ninguém, nunca a 1.

## Configurar no estilo Cisco

~~~
vlan 10
 name ADM
interface fa0/1
 switchport mode access
 switchport access vlan 10
interface gi0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
~~~

> Cuidado: Em um trunk que já tem lista, [[switchport trunk allowed vlan 30]] **substitui** a lista e derruba as outras VLANs. Para acrescentar, use [[switchport trunk allowed vlan add 30]]. Muita rede já caiu por causa dessa palavra.

HP/Aruba, Ubiquiti, MikroTik e outros dizem **tagged** (com etiqueta) e **untagged** (sem). Access é untagged em uma VLAN. Trunk é tagged em várias.

## Fazer as VLANs conversarem

Se cada VLAN é uma rede, entre elas é preciso **roteamento**:

1. **Router-on-a-stick**: um cabo trunk até o roteador, com uma subinterface por VLAN. Barato, limitado à velocidade desse cabo.
2. **Switch de camada 3**: o próprio switch roteia, com uma interface virtual (**SVI**) por VLAN. É o normal em empresa média.
3. **Firewall como gateway**: todo tráfego entre VLANs passa por inspeção. O mais seguro, desde que ele aguente o volume.

Separar em VLANs e liberar tudo entre elas organiza, mas **não protege**. A proteção vem das regras no ponto de roteamento.

## Telefone e PC na mesma porta

Telefones IP têm uma portinha para o computador. A porta do switch fica como access para o PC e recebe uma **voice VLAN** com etiqueta para o telefone:

~~~
switchport access vlan 10
switchport voice vlan 50
~~~

## Diagnóstico de VLAN

| Sintoma | Verifique |
| PC com IP de outro setor | VLAN da porta: [[show vlan brief]] |
| VLAN funciona em um switch e não no outro | Existe nos dois? Está permitida no trunk? [[show interfaces trunk]] |
| Dentro da VLAN funciona, fora não | Gateway da VLAN, SVI desligada, regra de firewall |
| VLAN não recebe DHCP | Relay e escopo |

Agora faça você mesmo. Missão 2, VLANs e trunk. Digite, erre, use o ponto de interrogação.

{{lab:cli-1}}

> Na prática: Instale o **Cisco Packet Tracer**, gratuito com conta na Cisco Networking Academy. Monte dois switches, quatro PCs e um roteador, e reproduza esta topologia inteira.
`,
fey: ['Por que criar VLANs sem regras entre elas não aumenta de verdade a segurança?', 'A VLAN isola a camada 2, então o broadcast não passa e as redes ficam separadas. Mas, assim que um roteador ou switch de camada 3 liga as VLANs sem restrição, qualquer máquina alcança qualquer outra por IP. A segurança vem das regras no ponto de roteamento, permitindo só o que cada setor precisa.'],
quiz: [
['Dois PCs no mesmo switch, um na VLAN 10 e outro na 20. O que é necessário para conversarem?', 'Um equipamento de camada 3 que roteie entre as VLANs', 'Um cabo ligando as duas portas', 'A mesma máscara de sub-rede configurada nos dois', 'Uma porta trunk em cada PC', 'VLANs são redes distintas. Entre redes, é preciso roteamento.'],
['Qual padrão define a etiqueta de VLAN no quadro?', '802.1Q', '802.1X', '802.3af', '802.11ax', '802.1X é autenticação, 802.3af é PoE e 802.11ax é Wi-Fi 6.'],
['A VLAN 30 existe nos dois switches, mas não passa de um para o outro. O que verificar?', 'Se está na lista de VLANs permitidas do trunk', 'Se o DNS tem um registro para a VLAN 30', 'Se os PCs usam Windows 11', 'Se o broadcast está ligado', 'O trunk só leva as VLANs permitidas.'],
['O trunk permite 10,20 e você digita "switchport trunk allowed vlan 30". O que acontece?', 'Só a VLAN 30 passa a ser permitida', 'As VLANs 10, 20 e 30 ficam permitidas', 'O comando é recusado', 'A porta vira access na VLAN 30', 'Sem a palavra add, a lista é substituída.'],
['Um AP oferece os SSIDs Corporativo e Visitantes, em VLANs diferentes. A porta do switch para ele deve ser:', 'Trunk com as VLANs dos SSIDs', 'Access na VLAN 1', 'Access na VLAN de visitantes', 'Desligada do PoE', 'Várias VLANs no mesmo cabo exigem trunk (tagged).'],
['O que é uma SVI?', 'A interface virtual de uma VLAN em um switch, usada como gateway ou gerência', 'Um cabo especial entre switches que transporta várias VLANs ao mesmo tempo', 'Um tipo de ataque em VLAN', 'O número da etiqueta 802.1Q', 'Em um switch de camada 3, cada SVI costuma ser o gateway da VLAN.'],
['Por que não usar a VLAN 1 como nativa e para usuários?', 'É a padrão de tudo, o que facilita erros e ataques entre VLANs', 'Ela não aceita mais de 10 dispositivos', 'Ela não suporta IPv4', 'Ela é reservada pela norma para enlaces de fibra óptica', 'Equipamento novo e porta esquecida caem na VLAN 1. Deixe-a sem uso.']],
cards: [['A trinca da VLAN', 'Uma VLAN, uma sub-rede, um gateway.'], ['Access x trunk', 'Access: uma VLAN, sem etiqueta. Trunk: várias, com etiqueta 802.1Q.'], ['Acrescentar a VLAN 30 a um trunk Cisco', 'switchport trunk allowed vlan add 30'], ['O que é VLAN nativa?', 'A que atravessa o trunk sem etiqueta. Deve ser igual nas duas pontas.'], ['Router-on-a-stick', 'Roteamento entre VLANs com um único cabo trunk e subinterfaces no roteador.'], ['Tagged e untagged em termos Cisco', 'Untagged: access. Tagged: VLAN no trunk.']] });

M({ id: 'm14', n: 14, lv: 3, min: 150, t: 'Switches em nível profissional', sub: 'Laços, redundância e portas que se defendem sozinhas.',
cena: 'Alguém encontrou um cabo solto na sala de reunião e, com boa intenção, ligou a outra ponta na parede. Em dez segundos a empresa inteira parou.',
body: R`
## O laço que derruba tudo

O quadro Ethernet não tem TTL. Se há dois caminhos entre switches, um broadcast **gira para sempre** e se multiplica a cada volta. É a **tempestade de broadcast**: LEDs piscando juntos, switches a 100% de CPU, rede parada.

Mas você **quer** caminhos redundantes. O **Spanning Tree Protocol (STP)** resolve: mantém os cabos extras ligados, só que **bloqueados**, e os ativa se o principal cair.

## Como o STP decide

1. Elege um switch central, a **root bridge**: o de menor **bridge ID** (prioridade e depois MAC).
2. Cada um dos outros escolhe sua **root port**, o caminho de menor custo até a raiz.
3. Em cada segmento, uma **designated port** encaminha.
4. O que sobra fica **bloqueado** (alternate).

> Pegadinha: Se ninguém configura a prioridade, vence o menor MAC, em geral **o switch mais antigo da empresa**. Todo o tráfego passa a girar em torno dele. Defina a raiz de propósito no switch principal.

~~~
spanning-tree mode rapid-pvst
spanning-tree vlan 10,20 root primary
~~~

O STP original levava até 50 segundos para se ajustar. O **Rapid STP** (802.1w) faz em poucos segundos ou menos. Use sempre a versão rápida.

## Portas de usuário

- **PortFast**: a porta sobe na hora, sem esperar o STP. Só para dispositivos finais.
- **BPDU Guard**: se chegar mensagem de STP (alguém ligou um switch ali), a porta desliga. É o que teria salvado a sala de reunião.
- **Root Guard**: impede que um switch de fora vire a raiz.
- **Storm control**: limita broadcast por porta.

## Juntar cabos: LACP

Dois cabos entre switches? Sem ajuda, o STP bloqueia um. Com **LACP** (802.3ad), eles viram **um enlace lógico** (EtherChannel, port-channel, LAG): soma de capacidade e continuidade se um cair.

~~~
interface range gi0/1 - 2
 channel-group 1 mode active
~~~

> Pegadinha: Dois cabos de 1 Gbps **não** fazem um download de 2 Gbps. Cada conversa vai inteira por um dos cabos. O ganho aparece com muitas conversas ao mesmo tempo. As portas precisam ter configuração idêntica nos dois lados.

## Segurança na porta do switch

| Recurso | Contra o quê |
| **Port security** | MACs demais ou desconhecidos na porta |
| **DHCP snooping** | Servidor DHCP falso. Só a porta confiável pode responder |
| **Inspeção dinâmica de ARP** | ARP spoofing, usando a tabela do DHCP snooping |
| **IP source guard** | IP falsificado na origem |
| **RA guard** | Roteador IPv6 falso |
| **802.1X** | Dispositivo não autorizado (módulo 26) |

Quando a porta viola uma regra, ela costuma entrar em **err-disabled**. Antes de religar, descubra o motivo com [[show interfaces status err-disabled]]. Depois, [[shutdown]] e [[no shutdown]].

## Descobrir o que está ligado onde

**LLDP** (aberto) e **CDP** (Cisco) fazem os equipamentos se apresentarem aos vizinhos: nome, porta, modelo. É a forma mais rápida de desenhar uma rede desconhecida:

~~~
show lldp neighbors
show mac address-table address 3c52.8201.77aa
~~~

Deixe esses protocolos **desligados** nas portas que saem da empresa.

## Desenho em camadas

- **Acesso**: onde os usuários conectam. VLAN, PoE, segurança de porta.
- **Distribuição**: junta os switches de acesso, roteia entre VLANs, aplica políticas.
- **Núcleo**: transporte rápido entre blocos.

Empresas médias unem as duas últimas no **núcleo colapsado**: dois switches de camada 3 redundantes e os de acesso ligados a ambos. Data centers usam **spine-leaf**, em que todo leaf fala com todo spine e a distância é sempre igual.

> Na prática: Missão 4 do simulador abaixo, "Endurecer o switch". São os mesmos controles que uma auditoria vai procurar.

{{lab:cli-3}}
`,
fey: ['Como um único cabo ligado em duas tomadas pode derrubar uma empresa inteira, e quais configurações evitariam isso?', 'O cabo cria um laço. Como o quadro Ethernet não tem TTL, cada broadcast circula sem fim e se multiplica até consumir a rede e a CPU dos switches. O STP bloquearia o caminho duplicado. Nas portas de usuário, o BPDU Guard desligaria a porta ao receber mensagem de STP, e o storm control limitaria o volume de broadcast.'],
quiz: [
['Por que um laço de camada 2 é tão destrutivo?', 'O quadro Ethernet não tem TTL e circula para sempre', 'O DHCP esgota os endereços', 'O cabo superaquece', 'O roteador perde a rota padrão e devolve os quadros', 'O pacote IP morre quando o TTL zera. O quadro não tem esse limite.'],
['Ninguém configurou prioridades de STP. Quem vira a root bridge?', 'O switch de menor MAC', 'O switch com mais portas', 'O switch mais rápido', 'O switch ligado primeiro', 'Com prioridades iguais, o desempate é o menor endereço MAC.'],
['Qual recurso desliga a porta de usuário quando alguém conecta um switch nela?', 'BPDU Guard', 'PortFast', 'LACP', 'CDP', 'Switches enviam BPDUs. Uma porta de usuário não deveria recebê-las.'],
['Dois links de 1 Gbps em LACP. Qual a velocidade máxima de uma única cópia de arquivo?', '1 Gbps', '2 Gbps', '500 Mbps', '4 Gbps', 'Cada fluxo segue por um só membro. A soma vale para vários fluxos.'],
['A inspeção dinâmica de ARP depende de qual outro recurso?', 'Tabela do DHCP snooping', 'Tabela de rotas do OSPF', 'Lista de VLANs do trunk', 'Certificado do switch', 'Ela compara o ARP com quem recebeu qual IP em qual porta.'],
['Uma porta está em err-disabled. O que fazer primeiro?', 'Descobrir o motivo da violação antes de religar', 'Trocar o switch', 'Religar a porta em laço até estabilizar', 'Desativar o STP', 'Religar sem entender só repete o bloqueio ou reabre o risco.'],
['Você assumiu uma rede sem documentação. Qual protocolo aberto ajuda a mapear as ligações?', 'LLDP', 'STP', 'NTP', 'SMTP', 'LLDP mostra vizinho, porta e modelo. CDP faz o mesmo entre equipamentos Cisco.']],
cards: [['Para que serve o STP?', 'Evitar laços de camada 2 bloqueando caminhos redundantes e ativando-os em falha.'], ['Como é eleita a root bridge?', 'Menor bridge ID: prioridade e, no empate, menor MAC.'], ['PortFast e BPDU Guard', 'PortFast sobe a porta na hora. BPDU Guard a desliga se receber BPDU.'], ['O que faz o LACP?', 'Une vários cabos em um enlace lógico, com soma de capacidade e redundância.'], ['DHCP snooping protege contra?', 'Servidores DHCP não autorizados.'], ['LLDP x CDP', 'Ambos descobrem vizinhos. LLDP é aberto e CDP é da Cisco.'], ['O que é err-disabled?', 'Porta desligada pelo switch por violação de uma proteção.']] });

M({ id: 'm15', n: 15, lv: 3, min: 210, t: 'Roteamento', sub: 'Tabela de rotas, OSPF e o protocolo que mantém a internet de pé.',
cena: 'A filial de Goiânia abriu com a rede 10.2.0.0/16. O enlace subiu e os roteadores se enxergam, mas ninguém da matriz alcança a filial. Falta alguém contar o caminho aos roteadores.',
body: R`
## O que um roteador faz

Para cada pacote: lê o IP de destino, procura na **tabela de rotas** o melhor caminho, diminui o TTL, monta um quadro novo e envia. Ele só conhece três fontes de rota: redes **conectadas**, rotas **estáticas** (alguém digitou) e rotas **dinâmicas** (aprendidas de outros roteadores).

~~~
C    10.1.10.0/24 is directly connected, Vlan10
S    10.2.0.0/16 [1/0] via 10.0.0.2
O    10.3.0.0/16 [110/20] via 10.0.0.6
S*   0.0.0.0/0 [1/0] via 198.51.100.1
~~~

A última é a **rota padrão**: "não conheço, mande para lá". Seu PC também tem uma tabela. Veja com [[route print]].

## Quem vence quando há mais de uma rota

A ordem é sempre esta:

1. **Prefixo mais longo**: a rota mais específica ganha, sempre.
2. **Distância administrativa**: entre rotas para o mesmo prefixo, a fonte mais confiável. Conectada 0, estática 1, OSPF 110, RIP 120.
3. **Métrica**: dentro do mesmo protocolo, o menor custo.

{{lab:rotas}}

## Rota estática

~~~
ip route 10.2.0.0 255.255.0.0 10.0.0.2
~~~

Lê-se: "para chegar em 10.2.0.0/16, entregue a 10.0.0.2". Simples e previsível, ótima com poucas redes. O problema é que ela **não percebe** quando o caminho além do vizinho morre.

> Pegadinha: Rota é via de mão única. Se a matriz sabe chegar à filial e a filial não sabe voltar, o ping falha. Configure e confira **os dois lados**.

**Rota flutuante**: uma segunda estática com distância maior, que só entra se a primeira sair. Backup barato:

~~~
ip route 0.0.0.0 0.0.0.0 198.51.100.1
ip route 0.0.0.0 0.0.0.0 203.0.113.1 10
~~~

## OSPF: os roteadores conversam

Com dez filiais, manter estáticas é receita para erro. No **OSPF**, cada roteador conta aos vizinhos quais enlaces possui. Todos montam o **mesmo mapa** da rede e calculam o menor caminho (algoritmo de Dijkstra). Um enlace caiu? Em segundos todos recalculam.

- **Custo** vem da largura de banda: mais rápido, menor custo.
- **Área**: divide redes grandes. Toda área se liga à **área 0**. Redes pequenas usam só ela.
- **Router ID**: a identidade do roteador. Defina manualmente.
- **DR e BDR**: em uma rede com vários roteadores no mesmo segmento, um representante centraliza as trocas.

~~~
router ospf 1
 router-id 1.1.1.1
 network 10.1.10.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0
 passive-interface gi0/0
~~~

O [[0.0.0.255]] é a **máscara curinga**: a máscara invertida (255 menos cada octeto). A interface **passiva** anuncia a rede e não tenta formar vizinhança com os usuários.

Vizinhança não sobe? Confira: mesma área, mesma máscara, mesmos temporizadores, mesmo MTU e mesma autenticação. O estado saudável é **FULL**.

## BGP: entre organizações

A internet é a união de **sistemas autônomos (AS)**: operadoras, provedores, grandes empresas, cada um com um número. O **BGP** troca rotas entre eles, por TCP 179, e escolhe não só pelo caminho curto, mas por **política**: contrato, custo, preferência.

Você vai encontrar BGP em empresas com dois provedores e IP próprio, em provedores de internet e em conexões com a nuvem. No nível do curso, basta saber: OSPF **dentro**, BGP **entre** organizações.

## Diagnóstico de rota

~~~
show ip route 10.2.0.15       qual rota vence para este destino
show ip ospf neighbor         vizinhos e estado
ping 10.2.0.15 source vlan 10 testa com o IP que o usuário usaria
~~~

O último é importante: um ping comum sai com o IP da interface de saída, que o outro lado talvez conheça, enquanto a rede do usuário não. Teste **com a origem certa**.

> Na prática: Faça a missão 5 do simulador de linha de comando, "OSPF entre matriz e filial". Depois rode [[route print]] no seu Windows e identifique a rota padrão e a rota da sua rede local.

{{lab:cli-4}}
`,
fey: ['A matriz tem rota para a filial, o enlace está no ar, mas o ping do PC da matriz para o PC da filial falha. Qual é a sua principal suspeita e como confirma?', 'Falta a rota de volta: o pacote chega e o roteador da filial não sabe devolver para a rede da matriz. Confirmo no roteador da filial com show ip route para a rede da matriz. Também comparo um ping do roteador com e sem origem na rede do usuário: se só falha com a origem do usuário, está confirmado. Corrijo com a rota estática ou anunciando a rede no OSPF.'],
quiz: [
['A tabela tem 10.0.0.0/8, 10.1.0.0/16 e 0.0.0.0/0. Por onde vai 10.1.5.5?', 'Pela 10.1.0.0/16', 'Pela 10.0.0.0/8', 'Pela 0.0.0.0/0', 'Divide entre as três', 'Vence o prefixo mais longo que contém o destino.'],
['A mesma rede é aprendida por OSPF e por rota estática. Qual é usada?', 'A estática, por ter distância administrativa menor', 'A do OSPF, por ser dinâmica e mais atual', 'As duas, em balanceamento', 'A mais recente', 'Estática tem distância 1 e OSPF tem 110. Menor vence.'],
['O que representa a rota 0.0.0.0/0?', 'O caminho para qualquer destino sem rota mais específica', 'Uma rota inválida a ser apagada', 'A rede local do próprio roteador, sem máscara definida', 'Um destino bloqueado', 'É a rota padrão. Tem prefixo zero, por isso é a última opção.'],
['Dois roteadores OSPF não formam vizinhança. O que comparar?', 'Área, máscara, temporizadores, MTU e autenticação', 'Marca, modelo e cor do cabo', 'Nome do host, senha de enable e servidor DNS', 'Servidores DNS configurados', 'Esses parâmetros precisam combinar nas duas pontas.'],
['Qual a máscara curinga de 255.255.255.240?', '0.0.0.15', '0.0.0.240', '0.0.0.16', '255.255.255.15', '255 menos 240 é 15.'],
['Qual protocolo troca rotas entre operadoras na internet?', 'BGP', 'OSPF', 'STP', 'ARP', 'OSPF é interno. BGP liga sistemas autônomos.'],
['Para que serve uma rota estática flutuante?', 'Assumir como backup quando a rota principal some', 'Mudar de destino a cada pacote', 'Distribuir endereços IP', 'Evitar laços entre switches com cabos redundantes', 'Ela tem distância maior e só entra na tabela quando a principal sai.']],
cards: [['Ordem de escolha de rotas', 'Prefixo mais longo, depois distância administrativa, depois métrica.'], ['Distância administrativa: conectada, estática, OSPF', '0, 1 e 110.'], ['OSPF x BGP', 'OSPF dentro da organização. BGP entre sistemas autônomos.'], ['O que é máscara curinga?', 'A máscara invertida: 255 menos cada octeto.'], ['O que faz passive-interface no OSPF?', 'Anuncia a rede, mas não forma vizinhança naquela interface.'], ['Estado saudável de um vizinho OSPF', 'FULL (ou 2-WAY entre roteadores que não são DR nem BDR).']] });

M({ id: 'm16', n: 16, lv: 3, min: 150, t: 'NAT, links e alta disponibilidade', sub: 'Sair para a internet, publicar serviços e sobreviver a falhas.',
cena: 'A empresa tem 80 pessoas, um IP público e um único link. Na terça, um caminhão levou o poste. Foram seis horas sem faturar.',
body: R`
## NAT: muitos por trás de um

IPs privados não circulam na internet. O **NAT** troca o endereço na borda. A forma mais comum é o **PAT** (ou NAT overload, masquerade): todos saem com o mesmo IP público, separados pela **porta**.

| Interno | Vira na internet |
| 192.168.10.21:51544 | 198.51.100.7:40012 |
| 192.168.10.33:51544 | 198.51.100.7:40013 |

O roteador guarda essa tabela e desfaz a troca na volta. Uma conexão nova vinda de fora não está na tabela, então é descartada.

> Pegadinha: Isso parece um firewall, mas não é. O NAT esconde endereços como efeito colateral. Ele não analisa tráfego, não segura um PC infectado que chama para fora e não existe em IPv6. Proteção é papel do firewall.

## Tipos de NAT

- **SNAT / PAT**: troca a origem. Usuários saindo.
- **DNAT / port forwarding**: troca o destino. Conexão em 198.51.100.7:443 vai para 10.1.40.10:443.
- **NAT estático (1:1)**: um público para um privado, nos dois sentidos.

Antes de publicar uma porta, pergunte se precisa mesmo. RDP, SMB, banco de dados e tela de administração **nunca** vão direto para a internet: use VPN.

## CGNAT: quando a operadora também faz NAT

Se o IP da WAN do seu roteador está entre 100.64.0.0 e 100.127.255.255, ou é diferente do que aparece em um site de "qual é meu IP", você está atrás de **CGNAT**. Redirecionar portas não funciona, porque o IP público não é seu. Saídas: pedir IP público, usar IPv6 ou um serviço que inicia a conexão de dentro para fora. Ferramentas de VPN em malha, como o Tailscale, fazem exatamente isso.

## Acessar o próprio site por dentro

O usuário interno abre [[loja.empresa.com.br]], que resolve para o IP público, e não funciona. Duas soluções: **NAT hairpin** no firewall ou, melhor, **split DNS**: o DNS interno responde com o IP privado e o externo com o público.

## Dois links

Com dois provedores, de preferência com **caminhos físicos diferentes**, o firewall monitora cada um e troca em caso de falha. Monitore um destino **além** da operadora: o link pode estar aceso e sem internet.

**SD-WAN** leva isso adiante: escolhe por aplicação, em tempo real, qual link usar conforme latência e perda. Voz vai pelo melhor, backup pelo mais barato.

**QoS** prioriza o que não pode esperar quando o enlace enche. Não cria banda, só decide quem passa primeiro.

## Gateway que não morre: VRRP e HSRP

Dois roteadores dividem um **IP virtual**, que é o gateway dos PCs. Um é o ativo. Se cair, o outro assume em segundos, e nenhum PC precisa mudar nada. **VRRP** é o padrão aberto e **HSRP** é da Cisco.

## Fazer a conta da disponibilidade

| Meta | Parada por ano |
| 99% | cerca de 3 dias e 15 horas |
| 99,9% | cerca de 8 horas e 45 minutos |
| 99,99% | cerca de 53 minutos |

Para cada componente pergunte: **se este item falhar, quem para?** Um link, um firewall, um switch, um nobreak, uma pessoa que sabe a senha. Cada resposta "todo mundo" é um ponto único de falha. Compare o custo de duplicar com o custo da hora parada. E **teste o plano B**: redundância nunca testada é só esperança.

> Na prática: Compare o IP da WAN do seu roteador de casa com o que aparece em um site de consulta de IP. Se forem diferentes, você está em CGNAT. Depois faça a missão 3 do simulador, "Roteador: VLANs, NAT e saída".

{{lab:cli-2}}
`,
fey: ['Um cliente liberou a porta 3389 no roteador para acessar o servidor de casa. Explique o risco e proponha uma alternativa.', 'Com a porta aberta, robôs encontram o RDP em pouco tempo e tentam senhas sem parar. Uma senha fraca, vazada ou uma falha no serviço dá a eles o servidor inteiro, e essa é uma entrada clássica de ransomware. A alternativa é fechar a porta e acessar por VPN com MFA, ou por um gateway de RDP. Assim só quem já se autenticou enxerga o servidor.'],
quiz: [
['Como o PAT diferencia conexões de vários PCs atrás de um só IP público?', 'Pelo número da porta', 'Pelo endereço MAC', 'Pelo nome do computador', 'Pelo TTL do pacote', 'Cada conversa recebe uma porta pública própria, anotada na tabela de tradução.'],
['A WAN do roteador mostra 100.72.4.9. O que isso indica?', 'O cliente está atrás de CGNAT', 'O cliente tem um IP público fixo', 'O DHCP da operadora falhou', 'O roteador está em modo bridge', '100.64.0.0/10 é a faixa compartilhada para NAT de operadora.'],
['O site interno só abre por fora da empresa. Qual solução é mais limpa?', 'Split DNS: o DNS interno responde com o IP privado', 'Trocar o navegador dos usuários', 'Liberar todas as portas do firewall', 'Dar um IP público a cada PC', 'Cada lado recebe o endereço que faz sentido para ele.'],
['O que o VRRP oferece?', 'Um gateway virtual compartilhado entre roteadores', 'Criptografia entre filiais', 'Distribuição automática de VLANs', 'Resolução de nomes redundante', 'Os PCs usam o IP virtual e não percebem a troca do roteador ativo.'],
['Afirmação correta sobre NAT e segurança:', 'NAT não substitui firewall, pois não analisa nem restringe o tráfego', 'Com NAT, PCs internos não podem ser infectados pela internet', 'NAT criptografa o tráfego de saída', 'NAT é obrigatório também em IPv6', 'Uma máquina infectada sai pelo NAT como qualquer outra.'],
['Disponibilidade de 99,9% permite aproximadamente quanto de parada por ano?', '8 horas e 45 minutos', '53 minutos', '3 dias e 15 horas', '5 minutos', '0,1% de 8760 horas é 8,76 horas.'],
['Dois links de operadoras diferentes chegam pelo mesmo poste. Qual o problema?', 'Um único acidente derruba os dois', 'As operadoras vão conflitar IPs', 'O NAT deixa de funcionar', 'O DNS fica duplicado', 'Redundância exige caminhos físicos distintos.']],
cards: [['SNAT x DNAT', 'SNAT troca a origem (saída). DNAT troca o destino (publicação de serviço).'], ['Faixa de CGNAT', '100.64.0.0/10'], ['Split DNS', 'O mesmo nome responde IP privado dentro e público fora.'], ['VRRP e HSRP', 'Gateway virtual redundante. VRRP é aberto e HSRP é Cisco.'], ['Parada anual com 99,99%', 'Cerca de 53 minutos.'], ['QoS cria banda?', 'Não. Só decide quem passa primeiro quando o enlace está cheio.']] });

M({ id: 'm17', n: 17, lv: 3, min: 120, t: 'IPv6 na prática', sub: 'Ele já está ligado na sua rede, quer você cuide dele ou não.',
cena: 'O ipconfig mostra um endereço fe80:: que ninguém configurou. Um colega sugere "desligar esse IPv6 que só atrapalha". Antes de concordar, vale entender o que ele faz ali.',
body: R`
## Por que existe

O IPv4 tem cerca de 4,3 bilhões de endereços, e eles se esgotaram. O **IPv6** tem 128 bits: endereços suficientes para dar um público a cada coisa conectada, sem NAT.

## Ler e encurtar

São oito grupos de quatro dígitos hexadecimais:

~~~
2001:0db8:0000:0010:0000:0000:0000:00a5
2001:db8:0:10::a5
~~~

Duas regras: remova **zeros à esquerda** em cada grupo e troque **uma única** sequência de grupos zerados por [[::]]. Só uma vez, senão não daria para saber quantos grupos cada uma esconde.

## Tipos de endereço

| Prefixo | Tipo | Papel |
| 2000::/3 | **Global unicast** | O público do IPv6 |
| fe80::/10 | **Link-local** | Só no enlace. Toda interface tem um |
| fc00::/7 (na prática fd) | **Unique local** | Uso interno, parente do IP privado |
| ff00::/8 | **Multicast** | Grupos. ff02::1 são todos os nós do enlace |
| ::1 | Loopback | O próprio computador |

**Não existe broadcast.** O multicast faz o papel dele com mais precisão.

O fe80 que você viu é normal e essencial: é por ele que os vizinhos se acham, e o gateway costuma ser um endereço link-local.

## Prefixos: sem conta de hosts

Uma LAN IPv6 é **/64**. Sempre. Metade é rede, metade é interface. A operadora costuma entregar um **/56** (256 redes /64) ou **/48** (65.536 redes). Você só precisa numerar as redes. Um padrão fácil é repetir a VLAN: VLAN 10 fica [[2001:db8:0:10::/64]].

## Como um PC recebe endereço

1. **SLAAC**: o roteador anuncia o prefixo em mensagens **RA** e o PC completa os outros 64 bits sozinho.
2. **DHCPv6**: um servidor entrega o endereço ou só extras, como DNS.
3. **Manual**: servidores e roteadores.

O gateway vem **sempre do RA**, nunca do DHCPv6. Diferença importante para quem vem do IPv4.

O trabalho do ARP é feito pelo **NDP**, que usa **ICMPv6**. Por isso, bloquear todo ICMPv6 no firewall **quebra a rede**. No IPv4 dava para bloquear ICMP e sobreviver. Aqui não.

Os 64 bits de interface podem vir do MAC pelo método **EUI-64**: insere [[ff:fe]] no meio e inverte o sétimo bit. MAC 3c:52:82:01:77:aa vira [[3e52:82ff:fe01:77aa]]. Os sistemas atuais preferem valores aleatórios, por privacidade.

## Conviver com os dois

- **Dual stack**: IPv4 e IPv6 juntos. É o mais comum. O sistema tenta IPv6 e recorre ao IPv4.
- **Túnel**: IPv6 dentro de IPv4, para atravessar trechos antigos.
- **NAT64 com DNS64**: clientes só IPv6 alcançando servidores só IPv4. Comum em redes móveis.

## O risco de ignorar

> Cuidado: Firewall com regras só para IPv4 em uma rede dual stack deixa **uma porta paralela aberta**. E, sem controle, qualquer máquina pode anunciar um RA falso e virar o gateway de todos. A defesa é o **RA guard** nos switches e regras equivalentes nos dois protocolos.

Desligar o IPv6 no Windows não é recomendado pela Microsoft, porque componentes do sistema contam com ele. Se for preciso, a orientação dela é **preferir IPv4** por configuração, e não removê-lo.

## Comandos

~~~
ping -6 google.com
tracert -6 google.com
netsh interface ipv6 show neighbors      equivalente ao arp -a
Get-NetIPAddress -AddressFamily IPv6
~~~

> Na prática: Rode [[ipconfig]] e separe os endereços IPv6 por tipo. Se só aparecer fe80, sua rede ainda não tem IPv6 global. Se houver um começando em 2, seu PC tem endereço público, e quem o protege é o firewall, não o NAT.
`,
fey: ['Um colega quer bloquear todo ICMPv6 no firewall "por segurança, como fazemos no IPv4". O que você responde?', 'No IPv6 o ICMPv6 não serve só para ping. O NDP, que descobre o MAC dos vizinhos no lugar do ARP, e os anúncios de roteador que dão prefixo e gateway usam ICMPv6. O aviso de pacote grande demais também, e roteadores IPv6 não fragmentam. Bloquear tudo quebra a rede. O certo é liberar os tipos necessários e barrar anúncios de roteador indevidos com RA guard.'],
quiz: [
['Qual a forma correta de abreviar 2001:0db8:0000:0000:0000:0000:0000:0001?', '2001:db8::1', '2001:db8:::1', '2001:db8::0::1', '21:db8::1', 'Zeros à esquerda saem e uma sequência de grupos zerados vira ::, uma única vez.'],
['O que significa um endereço que começa com fe80?', 'É link-local, válido só naquele enlace', 'É público e acessível da internet', 'O DHCP falhou', 'É um endereço de multicast', 'Toda interface IPv6 tem um. Não é sinal de erro como o 169.254.'],
['Qual o tamanho padrão de uma LAN IPv6?', '/64', '/24', '/48', '/128', 'SLAAC depende de 64 bits de interface.'],
['O que substitui o ARP no IPv6?', 'NDP, sobre ICMPv6', 'DHCPv6', 'DNS64', 'BGP', 'O Neighbor Discovery usa mensagens ICMPv6 em multicast.'],
['De onde o cliente aprende o gateway IPv6?', 'Dos anúncios do roteador (RA)', 'Da opção 3 do DHCPv6', 'Do registro AAAA', 'Do broadcast da rede', 'DHCPv6 não entrega gateway. Isso vem do RA.'],
['Uma rede dual stack tem regras de firewall só para IPv4. Qual o risco?', 'Tráfego IPv6 passa sem controle', 'O IPv4 fica mais lento', 'O IPv6 para de funcionar', 'Os endereços privados acabam', 'São dois caminhos. Os dois precisam de política equivalente.'],
['Quantas redes /64 cabem em um /56?', '256', '64', '8', '65.536', '64 menos 56 dá 8 bits: 2 elevado a 8.']],
cards: [['Quantos bits tem um IPv6?', '128.'], ['fe80::/10', 'Link-local: só no enlace, toda interface tem.'], ['Tamanho de uma LAN IPv6', '/64'], ['SLAAC', 'O PC monta o próprio endereço a partir do prefixo anunciado pelo roteador.'], ['Existe broadcast em IPv6?', 'Não. Multicast cumpre o papel.'], ['O que é dual stack?', 'IPv4 e IPv6 funcionando juntos na mesma rede.']] });

M({ id: 'm18', n: 18, lv: 3, min: 300, t: 'Windows Server e Active Directory', sub: 'Uma identidade para cada pessoa e uma política para cada máquina.',
cena: 'São 60 usuários com senha local em cada PC. Quem sai da empresa continua entrando no computador antigo. Chegou a hora do domínio empresa.local.',
body: R`
## O que o domínio muda

Sem domínio (**grupo de trabalho**), cada PC tem sua própria lista de usuários. Com o **Active Directory Domain Services (AD DS)**, existe um diretório central: uma conta por pessoa, válida em qualquer máquina, com regras aplicadas de um só lugar.

| Termo | O que é |
| **Domínio** | O conjunto administrado, como empresa.local |
| **Controlador de domínio (DC)** | Servidor que guarda o diretório e autentica |
| **Floresta** | Um ou mais domínios que confiam entre si. É a verdadeira fronteira de segurança |
| **OU** | Pasta para organizar objetos e aplicar políticas |
| **Grupo** | Reúne contas para dar permissão |
| **GPO** | Conjunto de configurações aplicadas a usuários e computadores |

Tenha **pelo menos dois DCs**. Eles se replicam, e com um só qualquer falha impede a empresa de logar.

> Curiosidade: O sufixo [[.local]] é ótimo para laboratório. Em empresas reais recomenda-se um subdomínio do domínio que você possui, como [[ad.empresa.com.br]], que evita conflito de nomes e facilita certificados.

## AD depende de DNS

O PC acha o DC pelos registros **SRV**. DNS errado é a causa número um de falha ao ingressar no domínio. Todos os membros usam **só o DNS interno**.

{{seq:kerberos}}

O **Kerberos** é o método principal. O **NTLM**, mais antigo e mais fraco, ainda aparece quando o acesso é por IP em vez de nome. A Microsoft vem reduzindo o uso dele, e você deve fazer o mesmo.

## Montar do zero

~~~
Rename-Computer -NewName DC01 -Restart
New-NetIPAddress -InterfaceAlias "Ethernet" -IPAddress 192.168.10.10 -PrefixLength 24 -DefaultGateway 192.168.10.1
Set-DnsClientServerAddress -InterfaceAlias "Ethernet" -ServerAddresses 192.168.10.10
Install-WindowsFeature AD-Domain-Services -IncludeManagementTools
Install-ADDSForest -DomainName "empresa.local" -InstallDns
~~~

O último comando pede uma senha de **DSRM**, usada para recuperar o diretório. Guarde-a no cofre de senhas. Ninguém lembra dela no dia em que precisa.

## Organizar antes de criar

Desenhe OUs pensando em **quem administra** e **qual política se aplica**:

~~~
empresa.local
 └─ XYZ
     ├─ Usuarios     (ADM, Vendas, TI)
     ├─ Computadores (Estacoes, Notebooks)
     ├─ Servidores
     ├─ Grupos
     └─ Desativados
~~~

~~~
New-ADOrganizationalUnit -Name "XYZ" -Path "DC=empresa,DC=local"
New-ADOrganizationalUnit -Name "Usuarios" -Path "OU=XYZ,DC=empresa,DC=local"
New-ADUser -Name "Marina Souza" -SamAccountName marina.souza -UserPrincipalName marina.souza@empresa.local -Path "OU=Usuarios,OU=XYZ,DC=empresa,DC=local" -AccountPassword (Read-Host -AsSecureString "Senha") -ChangePasswordAtLogon $true -Enabled $true
~~~

## Permissão por grupo, nunca por pessoa

O modelo **AGDLP**: **c**ontas em grupos **g**lobais (a função), que entram em grupos de **d**omínio **l**ocal (o recurso), que recebem a **p**ermissão.

- [[GG_Vendas]]: as pessoas de vendas.
- [[DL_PastaVendas_Modificar]]: quem altera a pasta.
- GG_Vendas dentro de DL_PastaVendas_Modificar. Permissão NTFS só para o segundo.

Chegou alguém em vendas? Um grupo e pronto. Auditoria perguntou quem altera a pasta? Um lugar para olhar.

## GPO: configurar 60 máquinas de uma vez

A ordem de aplicação é **LSDOU**: Local, Site, Domínio, OU. **A última vence** quando há conflito.

- **Configuração do Computador** vale para a máquina, seja quem for o usuário.
- **Configuração do Usuário** acompanha a pessoa.

~~~
gpupdate /force            aplicar agora
gpresult /r                quais GPOs chegaram, e quais foram negadas
gpresult /h c:\temp\gpo.html
~~~

GPO não aplicou? Confira se o objeto está na **OU certa** (grupo não recebe GPO, só usuário e computador), se está vinculada, se a filtragem permite e se o DNS funciona.

> Cuidado: Não edite a **Default Domain Policy** para tudo. Deixe nela apenas senha e bloqueio de conta e crie GPOs pequenas, com nomes claros: [[C-Bloqueio-Tela-10min]], [[U-Mapear-Unidades]].

## Outros papéis comuns

**DHCP**, **DNS**, **servidor de arquivos**, **impressão**, **NPS** (RADIUS), **AD CS** (certificados), **WSUS** (atualizações, em descontinuação pela Microsoft, embora ainda suportado) e **Hyper-V**. Regra de ouro: um DC é **só DC** (com DNS e, em empresa pequena, DHCP). Nada de ERP nele.

## FSMO e replicação

Cinco funções existem em um só DC por vez. A que mais aparece é o **emulador de PDC**: horário, troca de senhas e bloqueios. Para saúde do ambiente:

~~~
netdom query fsmo
repadmin /replsummary
dcdiag /v
~~~

> Na prática: Ao concluir esta aula, o **Laboratório real** entra na sua trilha. As etapas 1 a 6 constroem exatamente este domínio em máquinas virtuais no seu PC. Faça sem pressa. Quem montou um domínio com as próprias mãos conversa de outro jeito em uma entrevista.
`,
fey: ['Marina entrou no grupo que dá acesso à pasta do Financeiro, mas continua recebendo acesso negado. O que você explica e o que faz?', 'A lista de grupos vai dentro do tíquete Kerberos, emitido no login. O tíquete atual foi criado antes da mudança e não contém o grupo novo. Peço para ela sair e entrar de novo no Windows. Se persistir, confiro com whoami /groups se o grupo aparece, se as permissões NTFS e do compartilhamento incluem esse grupo e se há uma negação explícita.'],
quiz: [
['Um PC não consegue ingressar no domínio: "controlador de domínio não pôde ser contatado". O ping no IP do DC funciona. O que verificar primeiro?', 'Se o DNS do PC aponta para o servidor DNS do domínio', 'Se o PC tem impressora instalada', 'Se o usuário pertence ao grupo TI do domínio', 'Se o cabo é Cat6', 'O ingresso depende dos registros SRV. Com DNS errado, o PC não acha o DC.'],
['Em caso de conflito entre GPOs, qual vence por padrão?', 'A vinculada à OU mais próxima do objeto', 'A do domínio, por estar mais acima', 'A do site', 'A política local', 'LSDOU: a última aplicada prevalece, e a OU mais próxima é a última.'],
['Qual a boa prática para dar acesso a uma pasta?', 'Dar permissão a um grupo e colocar pessoas nele', 'Dar permissão a cada pessoa individualmente', 'Dar controle total a Todos', 'Colocar os usuários em Administradores do Domínio', 'Grupos tornam a permissão auditável e simples de manter.'],
['Por que ter dois controladores de domínio?', 'Para que logins e DNS continuem se um deles falhar', 'Para dobrar a velocidade da internet', 'Porque a licença exige', 'Para separar usuários de computadores', 'Um único DC é ponto único de falha de toda a empresa.'],
['O usuário foi incluído em um grupo e não ganhou acesso. Qual a ação mais simples?', 'Sair e entrar novamente no Windows', 'Recriar a conta do usuário', 'Reinstalar o controlador de domínio', 'Trocar o IP do computador', 'Os grupos são gravados no tíquete durante o login.'],
['Qual comando mostra as GPOs aplicadas ao usuário e ao computador?', 'gpresult /r', 'gpupdate /force', 'repadmin /replsummary', 'netdom query fsmo', 'gpupdate aplica. gpresult informa o resultado.'],
['Onde NÃO se deve instalar o ERP da empresa?', 'No controlador de domínio', 'Em um servidor membro dedicado', 'Em uma máquina virtual própria', 'Em um servidor na VLAN de servidores', 'Cada serviço a mais no DC amplia a superfície de ataque sobre a identidade de todos.']],
cards: [['Ordem de aplicação das GPOs', 'Local, Site, Domínio, OU. A última vence.'], ['AGDLP', 'Contas em grupos globais, dentro de grupos de domínio local, que recebem a permissão.'], ['Como o PC encontra o DC?', 'Por registros SRV no DNS do domínio.'], ['gpupdate x gpresult', 'gpupdate aplica. gpresult mostra o que foi aplicado.'], ['Emulador de PDC cuida de quê?', 'Hora do domínio, trocas de senha e bloqueios.'], ['O que é DSRM?', 'Modo de recuperação do Active Directory, com senha própria.'], ['Verificar replicação entre DCs', 'repadmin /replsummary']] });

M({ id: 'm19', n: 19, lv: 3, min: 150, t: 'Virtualização, discos e backup', sub: 'Um servidor físico, muitos serviços e a certeza de conseguir voltar.',
cena: 'Existem quatro servidores físicos, cada um usando 8% da capacidade, todos fora da garantia. O backup é um HD externo sempre plugado. O que poderia dar errado?',
body: R`
## Virtualização

Um **hipervisor** divide um servidor físico em várias **máquinas virtuais (VMs)**, cada uma com seu próprio sistema.

- **Tipo 1**, direto no hardware: Hyper-V, VMware ESXi, Proxmox VE (KVM). É o de produção.
- **Tipo 2**, sobre um sistema comum: VirtualBox, VMware Workstation. Bom para estudo.

O seu Windows 11 Pro já inclui o **Hyper-V**, um hipervisor tipo 1.

**Contêiner** é diferente: não virtualiza a máquina, isola aplicações que **compartilham o mesmo núcleo** do sistema. Pesa menos, sobe em segundos e isola menos. Docker roda contêineres. Kubernetes administra muitos deles.

## A rede dentro do servidor

O hipervisor cria **switches virtuais**. No Hyper-V:

| Tipo | Quem conversa |
| **Externo** | VMs, o servidor físico e a rede real |
| **Interno** | VMs e o servidor físico |
| **Privado** | Só as VMs entre si |

A placa do servidor costuma ligar em uma porta **trunk**, e cada VM recebe sua VLAN. Esqueceu de permitir a VLAN no trunk? A VM fica isolada, mesmo com tudo certo dentro dela.

> Cuidado: **Snapshot (checkpoint) não é backup.** Ele fica no mesmo disco da VM e depende do disco original. Serve para voltar atrás depois de uma atualização, por horas ou poucos dias. Esquecido, cresce até encher o armazenamento e parar tudo.

## Discos em conjunto: RAID

| Nível | Mínimo | Perde quantos discos | Espaço útil | Uso |
| 0 | 2 | Nenhum | 100% | Nunca para dados que importam |
| 1 | 2 | 1 | 50% | Sistema operacional |
| 5 | 3 | 1 | n − 1 discos | Leitura. Arriscado com discos grandes |
| 6 | 4 | 2 | n − 2 discos | Volumes grandes |
| 10 | 4 | 1 por espelho | 50% | Bancos de dados e VMs |

RAID mantém o serviço no ar quando um disco morre. Ele **não protege** contra exclusão, ransomware, incêndio ou erro humano. Tudo isso é replicado na hora para todos os discos.

## Armazenamento em rede

- **DAS**: discos ligados direto ao servidor.
- **NAS**: entrega **arquivos** pela rede (SMB, NFS).
- **SAN**: entrega **blocos**, como se fosse um disco local, por iSCSI (sobre Ethernet) ou Fibre Channel. Coloque iSCSI em VLAN própria.

## Backup: a regra 3-2-1-1-0

- **3** cópias dos dados.
- **2** tipos de mídia ou sistemas diferentes.
- **1** fora do local.
- **1** desconectada ou **imutável**, que nem um administrador consegue apagar.
- **0** erros no teste de restauração.

O ransomware atual procura o backup **antes** de cifrar. Um HD sempre conectado ou uma pasta de rede acessível pela conta de administrador será cifrado junto.

| Tipo | Copia | Para restaurar |
| **Completo** | Tudo | Só ele |
| **Diferencial** | O que mudou desde o último completo | Completo e o último diferencial |
| **Incremental** | O que mudou desde o último backup | Completo e todos os incrementais |

## RPO e RTO: as perguntas para o dono

- **RPO**: quanto de **dado** posso perder? Backup diário significa até 24 horas de pedidos.
- **RTO**: em quanto **tempo** preciso voltar?

Quem responde é o negócio, não a TI. A TI apresenta o preço de cada resposta.

> Pegadinha: Backup que nunca foi restaurado é suposição. Marque um teste por trimestre: restaure um arquivo, uma VM inteira e um banco. Cronometre. O número obtido é o seu RTO real.

## Dimensionar

- **vCPU** pode ser alocada além do físico com moderação. **Memória**, em produção, não.
- Banco de dados sofre primeiro com **latência de disco**. Prefira SSD.
- Em um cluster de dois servidores, cada um precisa aguentar **a carga inteira** sozinho. É a conta do **N+1**.

> Na prática: No seu PC com 16 GB, reserve 6 GB para o Windows e distribua o resto: DC01 com 2 GB, um servidor membro com 2 GB, um cliente com 3 GB e um firewall com 1 GB. As etapas estão em **Laboratório real**.
`,
fey: ['O dono da empresa diz: "temos RAID 1 e snapshot diário, então estamos protegidos". O que você responde?', 'O RAID só cobre a falha de um disco: se alguém apaga ou um ransomware cifra, os dois discos recebem a mudança juntos. O snapshot fica no mesmo armazenamento, então some com ele. Falta backup de verdade: três cópias, em dois meios, uma fora do local e uma imutável ou desconectada, com testes de restauração. E pergunto quanto de dado e de tempo parado a empresa aceita perder, para dimensionar.'],
quiz: [
['Por que o RAID não substitui o backup?', 'Exclusões e ransomware são replicados na hora para todos os discos', 'O RAID só funciona em Linux', 'O RAID apaga sozinho os dados antigos quando o disco enche', 'O RAID precisa de internet', 'Ele protege contra falha de disco, não contra erro humano nem ataque.'],
['Quatro discos de 4 TB em RAID 6 oferecem quanto de espaço útil?', '8 TB', '12 TB', '16 TB', '4 TB', 'RAID 6 usa dois discos para paridade. Restam 2 × 4 TB.'],
['O negócio aceita perder no máximo 1 hora de pedidos. Isso define:', 'O RPO', 'O RTO', 'O MTU', 'O SLA da operadora', 'RPO é a perda de dados tolerada. RTO é o tempo até voltar.'],
['Qual cópia sobrevive a um ransomware com senha de administrador?', 'A imutável ou fisicamente desconectada', 'A pasta compartilhada no servidor de backup', 'O HD externo sempre plugado', 'O snapshot da VM', 'Tudo o que o administrador consegue apagar, o invasor com a senha dele também consegue.'],
['As VMs devem falar com o servidor físico, mas não com a rede da empresa. Que switch do Hyper-V usar?', 'Interno', 'Externo', 'Privado', 'Trunk', 'O privado exclui até o servidor físico. O externo alcança a rede real.'],
['Qual a principal diferença entre contêiner e VM?', 'Contêineres compartilham o núcleo do sistema hospedeiro', 'Contêineres precisam de mais memória que uma VM igual', 'VMs não têm sistema operacional', 'VMs só rodam em nuvem', 'Por isso o contêiner é leve e o isolamento da VM é mais forte.'],
['Backup completo no domingo e incrementais de segunda a quinta. Falha na sexta. O que é preciso restaurar?', 'O completo e os quatro incrementais', 'Só o incremental de quinta', 'O completo e o de quinta', 'Só o completo', 'Cada incremental guarda apenas o que mudou desde o anterior.']],
cards: [['Regra 3-2-1-1-0', '3 cópias, 2 mídias, 1 fora do local, 1 imutável ou offline, 0 erros no teste.'], ['RPO x RTO', 'RPO: quanto de dado posso perder. RTO: em quanto tempo volto.'], ['RAID 5, 6 e 10 toleram perder quantos discos?', '5: um. 6: dois. 10: um por espelho.'], ['NAS x SAN', 'NAS entrega arquivos. SAN entrega blocos.'], ['Snapshot é backup?', 'Não. Fica no mesmo armazenamento e depende do disco original.'], ['Incremental x diferencial', 'Incremental: desde o último backup. Diferencial: desde o último completo.']] });

M({ id: 'm20', n: 20, lv: 3, min: 210, t: 'Linux, PowerShell e automação', sub: 'O terminal como ferramenta de trabalho, não como obstáculo.',
cena: 'O firewall, o monitoramento e o site rodam em Linux. E alguém pediu a lista de computadores sem login há 90 dias, em 200 máquinas. Clicar não é mais opção.',
body: R`
## Por que Linux, mesmo no mundo Microsoft

Boa parte dos firewalls, storages, ferramentas de monitoramento e servidores na nuvem roda Linux. Você não precisa ser especialista. Precisa **entrar, entender e resolver**.

| Tarefa | Linux | Windows |
| Ver IP | [[ip a]] | ipconfig |
| Ver rotas | [[ip route]] | route print |
| Vizinhos (ARP) | [[ip neigh]] | arp -a |
| Portas em escuta | [[ss -tulpn]] | netstat -ano |
| Consultar DNS | [[dig nome]] | nslookup |
| Testar porta | [[nc -zv host 443]] | tnc host -Port 443 |
| Serviço | [[systemctl status nginx]] | Get-Service |
| Logs | [[journalctl -u nginx -f]] | Visualizador de Eventos |

## Dez minutos de sobrevivência

~~~
ssh analista@10.1.30.20        entrar no servidor
cd /etc   ls -la   pwd        andar e listar
cat, less, tail -f arquivo    ler (tail -f acompanha ao vivo)
grep -i erro /var/log/syslog  procurar texto
sudo apt update && sudo apt upgrade    atualizar Debian e Ubuntu
df -h   free -h   top         disco, memória e processos
nano arquivo                  editar
~~~

Permissões aparecem como [[-rw-r-----]]: dono, grupo e outros, cada um com leitura (4), escrita (2) e execução (1). [[chmod 640]] dá leitura e escrita ao dono, leitura ao grupo e nada aos demais. Evite [[777]], que libera tudo para todos.

**SSH com chave** em vez de senha: gere com [[ssh-keygen -t ed25519]], envie a parte **pública** ao servidor e guarde a privada com senha. Depois desative o login por senha.

## PowerShell: objetos, não texto

Todo comando segue **Verbo-Substantivo**: Get-Service, New-ADUser, Set-DnsClient. O caractere [[|]] passa o resultado adiante, e o que passa são **objetos com propriedades**.

~~~
Get-Service | Where-Object Status -eq 'Stopped' | Sort-Object Name
Get-Help Get-ADUser -Examples
Get-ADUser marina.souza -Properties * | Get-Member
~~~

A lista que pediram:

~~~
$limite = (Get-Date).AddDays(-90)
Get-ADComputer -Filter 'LastLogonDate -lt $limite' -Properties LastLogonDate |
  Select-Object Name, LastLogonDate |
  Export-Csv C:\Temp\inativos.csv -NoTypeInformation -Encoding UTF8
~~~

Testar várias portas de uma vez:

~~~
$alvos = 'dc01','srv-erp','srv-arq'
foreach ($a in $alvos) {
  $t = Test-NetConnection $a -Port 445 -WarningAction SilentlyContinue
  [pscustomobject]@{ Servidor = $a; Porta445 = $t.TcpTestSucceeded }
}
~~~

> Cuidado: Antes de qualquer comando que altera muitos objetos, rode com [[-WhatIf]]. Ele mostra o que seria feito sem fazer. E nunca execute um script da internet sem ler linha por linha.

## Automação de rede

Configurar 40 switches à mão gera 40 versões diferentes. A evolução é:

1. **Modelo** com variáveis: a mesma configuração, mudando nome e IP.
2. **Ansible**: você descreve o **estado desejado** em YAML e ele aplica por SSH, sem instalar nada no equipamento. Rodar duas vezes não duplica nada. Isso se chama **idempotência**.
3. **API e JSON**: controladoras e nuvem conversam assim.
4. **Infraestrutura como código**: Terraform ou Bicep criam ambientes inteiros a partir de arquivos versionados no **Git**, com histórico e revisão.

~~~
- name: Garantir VLANs da XYZ
  hosts: switches
  tasks:
    - cisco.ios.ios_vlans:
        config:
          - { vlan_id: 10, name: ADM }
          - { vlan_id: 20, name: VENDAS }
        state: merged
~~~

## IA no dia a dia da infraestrutura

Assistentes de IA já escrevem scripts, explicam logs e sugerem configurações, e o tema entrou no exame CCNA 2.0. Use com três cuidados:

- **Dados**: não cole senhas, chaves, IPs públicos nem configurações completas em ferramenta não autorizada pela empresa.
- **Contexto**: diga o papel, o ambiente, o objetivo e o formato que espera.
- **Verificação**: trate como sugestão de um colega apressado. Teste em laboratório. Um **agente** com permissão de alterar equipamentos precisa de limites, registro e aprovação humana.

> Na prática: Escreva um script que teste ping, DNS e a porta 443 de cinco endereços e grave um CSV. É pequeno, é útil e é o primeiro item do seu portfólio.
`,
fey: ['Por que dizer que o PowerShell trabalha com objetos, e não com texto, faz diferença na prática?', 'Quando um comando devolve texto, você precisa recortar colunas e torcer para o formato não mudar. No PowerShell, cada resultado tem propriedades com nome e tipo. Posso filtrar por Status, ordenar por data e exportar para CSV sem adivinhar posição. Isso deixa o script curto, legível e confiável.'],
quiz: [
['Qual comando Linux mostra as portas em escuta e os processos?', 'ss -tulpn', 'ip route', 'df -h', 'dig', 'ip route mostra rotas, df mostra disco e dig consulta DNS.'],
['O que faz o parâmetro -WhatIf no PowerShell?', 'Mostra o que o comando faria, sem executar', 'Executa e desfaz em seguida', 'Pede senha de administrador', 'Grava um log do comando', 'É a rede de segurança antes de alterações em massa.'],
['chmod 640 em um arquivo significa:', 'Dono lê e escreve, grupo lê, outros nada', 'Todos leem e escrevem', 'Dono executa, grupo escreve, outros leem', 'Só o grupo tem acesso', '6 é 4+2, 4 é leitura, 0 é nada.'],
['O que é idempotência em uma ferramenta como o Ansible?', 'Aplicar de novo leva ao mesmo estado, sem efeitos repetidos', 'Aplicar em todos os equipamentos ao mesmo tempo', 'Desfazer qualquer mudança automaticamente', 'Funcionar sem rede', 'Você descreve o estado final e a ferramenta só muda o que falta.'],
['No SSH com chaves, qual parte vai para o servidor?', 'A chave pública', 'A chave privada', 'As duas chaves', 'A senha da chave', 'A privada nunca sai da sua máquina.'],
['Você quer ajuda de uma IA para revisar a configuração do firewall da empresa. O que fazer antes?', 'Usar ferramenta autorizada e remover senhas, chaves e dados sensíveis', 'Colar o arquivo inteiro, para a ferramenta ter todo o contexto', 'Aplicar a sugestão direto em produção', 'Dar à IA a senha do firewall para testar', 'Classificar os dados vem antes da pergunta. A resposta é testada em laboratório.'],
['O que o caractere | faz no PowerShell?', 'Passa os objetos de um comando para o próximo', 'Executa dois comandos ao mesmo tempo', 'Comenta o resto da linha', 'Grava o resultado em arquivo', 'É o pipeline, a base de quase toda linha útil.']],
cards: [['Equivalente Linux de ipconfig e netstat', 'ip a e ss -tulpn'], ['Acompanhar um log ao vivo no Linux', 'tail -f arquivo, ou journalctl -u servico -f'], ['Valores de r, w e x', '4, 2 e 1.'], ['Estrutura de um comando PowerShell', 'Verbo-Substantivo, com objetos passando pelo pipeline.'], ['-WhatIf', 'Simula o comando sem executar.'], ['Infraestrutura como código', 'Ambiente descrito em arquivos versionados e aplicado por ferramenta, como Terraform ou Bicep.'], ['Ver a ajuda com exemplos no PowerShell', 'Get-Help comando -Examples']] });

M({ id: 'm21', n: 21, lv: 3, min: 120, t: 'Operar: monitorar, documentar, mudar', sub: 'O que separa uma rede montada de uma rede bem cuidada.',
cena: 'O disco do servidor encheu às 3h da manhã. Quem avisou foi o cliente, às 8h15. A única pessoa que sabia a senha do switch está de férias.',
body: R`
## Saber antes do usuário

Monitorar é responder três perguntas: está **no ar**, está **saudável** e **vai continuar** assim?

| Fonte | O que entrega |
| **ICMP** | Está vivo? Qual a latência? |
| **SNMP** | Contadores do equipamento: tráfego, erros, CPU, temperatura |
| **Syslog** | Mensagens de eventos em texto |
| **NetFlow / sFlow** | Quem fala com quem e quanto |
| **Agente** | Detalhes do sistema: disco, serviço, processo |
| **Teste sintético** | Simula o usuário: abre a página, faz login |

**SNMP**: o servidor consulta o equipamento pela UDP 161, e o equipamento avisa espontaneamente por **trap** na 162. Cada métrica tem um código, o **OID**. Use **SNMPv3**, com autenticação e cifra. Nas versões 1 e 2c a senha (community) vai em texto puro, e [[public]] é a primeira que qualquer atacante tenta.

**Syslog** classifica a gravidade de 0 a 7: 0 emergência, 1 alerta, 2 crítico, 3 erro, 4 aviso, 5 notificação, 6 informação, 7 depuração. **Quanto menor, pior.** Envie tudo para um servidor central: um equipamento que queima ou é invadido leva os próprios logs.

Ferramentas comuns: Zabbix, PRTG, Grafana com Prometheus, LibreNMS.

## Alerta bom é o que exige ação

- **Linha de base** primeiro: sem saber o normal, você não reconhece o anormal.
- Alerte com **antecedência**: disco a 85%, certificado a 30 dias do fim, concessões DHCP a 90%.
- Defina **dependência**: caiu o switch, receba um alerta, não os 24 de quem está ligado nele.
- Se ninguém faz nada com um alerta, apague-o. Excesso de alarme ensina a equipe a ignorar.

## Documentação que alguém usa

1. **Diagrama lógico**: VLANs, sub-redes, gateways, firewall, links.
2. **Diagrama físico**: rack, portas, cabos etiquetados.
3. **Plano de IP** e inventário, em um **IPAM** como o NetBox em vez de planilha solta.
4. **Contatos e contratos**: operadora, número do circuito, garantia.
5. **Runbooks**: passo a passo de tarefas e falhas conhecidas.
6. **Cofre de senhas** com acesso de mais de uma pessoa. Nunca senha em planilha ou no próprio diagrama.

O teste é simples: um colega que nunca viu a rede consegue resolver um problema às 2h da manhã só com os documentos?

## Mudar sem quebrar

A maioria das paradas em rede vem de **mudanças feitas por pessoas**, não de defeito. Toda mudança responde:

- **O que** muda e **por quê**?
- Qual o **risco** e quem é afetado?
- Como **testo** que deu certo?
- Como **volto atrás**, e em que horário decido voltar?

~~~
Antes: copy running-config tftp:      guarde a configuração atual
Rede remota: reload in 10             reinicia sozinho se você se trancar para fora
Deu certo: reload cancel              e só então grave a configuração
~~~

> Pegadinha: Na sexta às 17h, a mudança "rápida" vira o fim de semana. Prefira janelas com tempo e gente para desfazer.

## Falar a língua da empresa: ITIL em cinco termos

- **Incidente**: algo parou. Meta: **restaurar rápido**, mesmo com solução de contorno.
- **Problema**: a causa por trás dos incidentes. Meta: **não repetir**.
- **Mudança**: alteração controlada.
- **Requisição**: pedido normal, como um acesso novo.
- **SLA**: o prazo combinado com o negócio.

O impresso que trava toda segunda é um incidente por semana e **um** problema que ninguém abriu.

## Análise sem culpados

Depois de uma parada, escreva: linha do tempo, impacto, causa, o que funcionou, ações com responsável e data. Pergunte "o que permitiu que isso acontecesse?", não "quem fez?". Pessoas que têm medo escondem, e o que é escondido se repete.

> Na prática: Documente a rede da **sua casa** como se fosse um cliente: diagrama lógico, plano de IP, inventário com MAC, contato da operadora e um runbook "sem internet". Guarde no portfólio, sem senhas nem IP público.
`,
fey: ['Qual a diferença entre incidente e problema, e por que uma equipe que só trata incidentes nunca descansa?', 'Incidente é a interrupção em si, e o objetivo é voltar a funcionar logo, mesmo com contorno. Problema é a causa por trás. Se a equipe só reinicia o servidor toda semana, cada chamado é fechado, mas a causa continua gerando novos. Abrir um problema, achar a raiz e corrigir elimina a fila de incidentes repetidos.'],
quiz: [
['Qual mensagem de syslog é mais grave?', 'Severidade 2', 'Severidade 4', 'Severidade 6', 'Severidade 7', 'A escala vai de 0 (emergência) a 7 (depuração). Menor é mais grave.'],
['Por que preferir SNMPv3 ao SNMPv2c?', 'Tem autenticação e criptografia', 'Usa menos memória', 'Não precisa de servidor', 'Funciona sem endereço IP', 'Na v2c a community trafega em texto puro.'],
['A impressora trava toda segunda-feira. O chamado é resolvido reiniciando. O que está faltando?', 'Abrir um registro de problema e investigar a causa', 'Aumentar o SLA', 'Fechar os chamados mais rápido', 'Desativar o monitoramento da impressora', 'Incidentes repetidos com contorno indicam um problema não tratado.'],
['Você vai alterar remotamente a interface por onde está conectado. Qual precaução ajuda?', 'Agendar reinício automático para desfazer se perder o acesso', 'Gravar a configuração nova antes de testar o acesso', 'Fazer na sexta no fim do dia', 'Desligar o syslog', 'Com reload in 10, se você se trancar para fora, o equipamento volta à configuração salva.'],
['O link está cheio e você precisa saber quem consome a banda. Qual fonte responde melhor?', 'NetFlow ou sFlow', 'Ping contínuo', 'Certificado do servidor', 'Tabela ARP', 'SNMP mostra quanto passa. NetFlow mostra quem fala com quem.'],
['O monitoramento gera 300 alertas por dia e ninguém olha. O que fazer?', 'Manter só alertas que exigem ação e ajustar limites e dependências', 'Contratar mais pessoas para ler todos os alertas em turnos', 'Desligar o monitoramento', 'Enviar os alertas também por SMS', 'Alarme que não gera ação ensina a ignorar os importantes.'],
['O que não deve estar no diagrama de rede compartilhado?', 'As senhas dos equipamentos', 'As sub-redes de cada VLAN', 'Os nomes dos switches', 'O gateway de cada rede', 'Credenciais ficam em cofre de senhas, com controle de acesso.']],
cards: [['Escala de severidade do syslog', '0 emergência até 7 depuração. Menor é mais grave.'], ['Incidente x problema', 'Incidente: restaurar rápido. Problema: eliminar a causa.'], ['Portas do SNMP', 'UDP 161 consulta, 162 trap.'], ['O que é linha de base?', 'O comportamento normal medido, contra o qual se reconhece o anormal.'], ['Quatro perguntas de uma mudança', 'O que e por quê, qual o risco, como testo, como volto atrás.'], ['O que é IPAM?', 'Ferramenta para gerenciar endereços IP e redes, como o NetBox.']] });
