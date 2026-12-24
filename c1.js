// Nível 1: Fundamentos.
// Formato do quiz: [pergunta, CORRETA, errada, errada, errada, explicação]. As alternativas são embaralhadas na tela.
// Texto: ## título, - lista, | tabela, ~~~ código, > Rótulo: destaque, [[código]], **negrito**, {{lab:id}}, {{seq:id}}.
const MODS = [], M = m => MODS.push(m), R = String.raw;

M({ id: 'm01', n: 1, lv: 1, min: 120, t: 'O que é uma rede', sub: 'Quem participa, como se mede e por que a internet é feita de redes menores.',
cena: 'É o seu primeiro dia cuidando da infraestrutura. A empresa tem cinco computadores, uma impressora e pessoas passando arquivo por pendrive. Seu trabalho é entender o que existe antes de mexer.',
body: R`
## Uma rede existe para compartilhar

Rede de computadores é um conjunto de dispositivos ligados entre si que conseguem trocar informação seguindo regras combinadas. Tire qualquer uma das três partes e não há rede: **dispositivos**, **meio de ligação** e **regras**.

Os dispositivos que as pessoas usam ou que prestam serviço se chamam **hosts** (ou dispositivos finais): computador, celular, impressora, servidor, câmera. Os que só existem para levar informação de um lado a outro são os **dispositivos de rede**: switch, roteador, ponto de acesso Wi-Fi, firewall.

O meio pode ser cabo de cobre, fibra óptica ou rádio. As regras se chamam **protocolos**.

> Analogia: Duas pessoas ao telefone seguem um protocolo sem perceber. Uma liga, a outra diz "alô", as duas falam na mesma língua, uma de cada vez, e alguém se despede. Se uma falar japonês e a outra português, a linha funciona e a conversa não. Em redes é igual: cabo bom com regra errada também não comunica.

## Cliente e servidor são papéis, não máquinas

**Servidor** é quem oferece um serviço. **Cliente** é quem pede. Quando você abre um site, seu navegador é o cliente. Quando o computador da recepção compartilha uma impressora, ele faz papel de servidor, mesmo sendo um PC comum.

Um servidor de verdade é um computador feito para ficar ligado 24 horas: fonte e discos redundantes, muita memória e um sistema próprio, como Windows Server ou Linux. O que o torna servidor, porém, é o serviço que ele presta.

Quando todo mundo compartilha com todo mundo sem um ponto central, chamamos de **ponto a ponto**. Funciona com cinco máquinas. Com cinquenta, ninguém mais sabe onde está o arquivo certo nem quem pode abrir o quê.

## Tamanho e alcance: LAN, WAN e a internet

| Sigla | O que é | Exemplo |
| **LAN** | Rede local, em um mesmo lugar, sob o seu controle | O escritório da Empresa XYZ |
| **WLAN** | Rede local sem fio | O Wi-Fi do escritório |
| **WAN** | Liga lugares distantes, normalmente usando uma operadora | Matriz em Uberlândia e filial em Goiânia |
| **VPN** | Caminho protegido que usa uma rede pública | Funcionário acessando a empresa de casa |

A **internet** é a rede que liga redes. Ela não tem um dono nem um computador central: são milhares de redes de operadoras, empresas e universidades que concordaram em usar os mesmos protocolos e se interligar.

> Pegadinha: Wi-Fi e internet não são a mesma coisa. Wi-Fi é o rádio entre o aparelho e o ponto de acesso. Dá para estar com Wi-Fi perfeito e sem internet, e essa diferença resolve metade dos chamados de "a internet caiu".

## Bits, bytes e a conta que todo mundo erra

A menor informação é o **bit**: 0 ou 1. Oito bits formam um **byte**, espaço de uma letra simples.

- Velocidade de rede se mede em **bits** por segundo, com **b minúsculo**: 100 Mbps.
- Tamanho de arquivo se mede em **bytes**, com **B maiúsculo**: 100 MB.

Divida por 8 para converter. Uma internet de 400 Mbps baixa no máximo 50 MB por segundo. Um arquivo de 1 GB (1000 MB) leva pelo menos 20 segundos, e na prática um pouco mais, porque parte da capacidade carrega os cabeçalhos dos protocolos.

## Velocidade não é uma coisa só

- **Largura de banda**: quanto cabe por segundo. É o número do contrato.
- **Vazão** (throughput): quanto realmente passou. Sempre menor.
- **Latência**: quanto tempo leva para ir e voltar, em milissegundos. É o que o [[ping]] mostra.
- **Jitter**: o quanto a latência varia. Voz e vídeo sofrem com isso.
- **Perda de pacotes**: o que não chegou e, em muitos casos, precisa ser reenviado.

> Analogia: Largura de banda é o número de faixas da estrada. Latência é a distância. Um caminhão cheio de HDs indo de Uberlândia a São Paulo tem largura de banda enorme e latência de um dia. Ótimo para backup, inútil para uma chamada de vídeo.

Por isso "contratar mais mega" não conserta uma chamada de vídeo picotada se o problema for latência, jitter ou perda.

## Topologia: o desenho das ligações

Topologia é a forma como os dispositivos se conectam. A que você vai encontrar em quase todo escritório é a **estrela**: cada computador tem seu próprio cabo até um switch central. Se um cabo falha, só aquele computador para. Se o switch falha, param todos: ele é um **ponto único de falha**.

Entre switches e entre unidades é comum criar caminhos extras (**malha parcial**) para que a queda de um enlace não derrube ninguém.

Toda topologia tem dois desenhos: o **físico** (onde estão os cabos, as salas, o rack) e o **lógico** (quem está em qual rede e por onde o tráfego passa). Um bom profissional mantém os dois.

> Na prática: Abra o Prompt de Comando do seu Windows e digite [[ipconfig]]. Procure "Endereço IPv4" e "Gateway Padrão". O primeiro é o endereço do seu computador na LAN. O segundo é a porta de saída para outras redes. Depois digite [[ping 8.8.8.8]] e observe o tempo em ms. Você acabou de medir latência.
`,
fey: ['Um usuário diz: "contratei 500 mega e o download só chega a 60, fui enganado". O que você explica?', 'O contrato está em megabits por segundo e o download aparece em megabytes por segundo. Um byte tem 8 bits, então 500 dividido por 8 dá 62,5 MB/s no máximo. Chegar a 60 MB/s é praticamente o total contratado. A pequena diferença vai para os cabeçalhos dos protocolos.'],
quiz: [
['Uma conexão de 200 Mbps baixa, no melhor caso, quantos megabytes por segundo?', '25 MB/s', '200 MB/s', '20 MB/s', '1600 MB/s', '200 dividido por 8 bits dá 25. Rede é medida em bits, arquivo em bytes.'],
['O notebook mostra Wi-Fi conectado com sinal cheio, mas nenhum site abre. O que isso prova?', 'Que o enlace de rádio até o ponto de acesso está bom, e só isso', 'Que a internet da operadora está funcionando', 'Que o problema está no site acessado', 'Que a placa de rede do notebook está com defeito', 'Wi-Fi é só o trecho entre o aparelho e o ponto de acesso. O problema pode estar no IP, no DNS, no roteador ou na operadora.'],
['Um PC comum compartilha uma pasta com os colegas. Nessa troca, ele é:', 'Servidor, porque está oferecendo o serviço', 'Cliente, porque não roda Windows Server', 'Dispositivo de rede, porque repassa dados', 'Roteador, porque liga os colegas entre si', 'Cliente e servidor são papéis. Quem oferece o serviço é o servidor naquela conversa.'],
['Chamadas de vídeo picotam, mas downloads estão rápidos. Que medida investigar primeiro?', 'Latência, jitter e perda de pacotes', 'A largura de banda contratada', 'O tamanho do disco dos computadores', 'A quantidade de computadores ligados no switch', 'Download rápido mostra que há banda. Tempo real sofre com atraso, variação do atraso e perda.'],
['Em uma topologia estrela, o cabo de um computador se rompe. O que acontece?', 'Só aquele computador perde a rede', 'Todos os computadores perdem a rede', 'O switch reinicia sozinho', 'Metade dos computadores perde a rede', 'Cada máquina tem seu próprio cabo até o centro. O ponto único de falha é o switch, não o cabo de cada um.'],
['O que melhor descreve a internet?', 'Muitas redes independentes interligadas pelos mesmos protocolos', 'Um grande servidor central operado por uma empresa', 'Uma rede local muito extensa com um único dono', 'O conjunto de todos os sites que existem', 'Ela é uma rede de redes. Os sites são só um dos serviços que rodam sobre ela.'],
['Matriz e filial em cidades diferentes ligadas por operadora formam:', 'Uma WAN', 'Uma LAN', 'Uma WLAN', 'Uma topologia estrela', 'WAN liga locais distantes, normalmente usando a infraestrutura de uma operadora.']],
cards: [['Qual a diferença entre Mbps e MB/s?', 'Mbps são megabits por segundo (rede). MB/s são megabytes por segundo (arquivo). Divida Mbps por 8.'], ['O que é latência?', 'O tempo que a informação leva para ir e voltar, em milissegundos. É o que o ping mostra.'], ['O que é jitter?', 'A variação da latência. Prejudica voz e vídeo.'], ['LAN ou WAN?', 'LAN: local, sob seu controle. WAN: liga lugares distantes, em geral por operadora.'], ['O que é um ponto único de falha?', 'Um componente cuja queda derruba todo o serviço, como o único switch do escritório.']] });

M({ id: 'm02', n: 2, lv: 1, min: 150, t: 'O modelo em camadas', sub: 'OSI e TCP/IP: o mapa que você vai usar em todo diagnóstico.',
cena: 'O sistema da loja não abre. Um colega troca o cabo, outro reinstala o navegador, outro liga para a operadora. Ninguém sabe em que parte do caminho está o defeito. Você precisa de um mapa.',
body: R`
## Dividir para conseguir entender

Mandar um arquivo de um computador a outro envolve eletricidade, endereços, caminhos, controle de erro e formato de dados. Ninguém resolve isso de uma vez. A solução foi dividir o trabalho em **camadas**: cada uma cuida de um problema, usa o serviço da camada de baixo e atende a de cima.

> Analogia: Você escreve uma carta, põe em um envelope com endereço, a agência põe o envelope em um malote, o malote vai no caminhão. O motorista não lê a carta. Você não conhece a estrada. Cada um faz sua parte e a troca do caminhão por avião não muda nada na sua carta.

## As 7 camadas do OSI

O modelo **OSI** é uma referência. Nenhum equipamento "roda OSI", mas todo profissional fala usando ele.

| Camada | Pergunta que ela responde | O que mora ali | Unidade |
| **7 Aplicação** | O que o programa quer? | HTTP, DNS, SMTP, SMB | Dados |
| **6 Apresentação** | Em que formato e com que cifra? | Codificação, compressão, criptografia | Dados |
| **5 Sessão** | Como manter a conversa organizada? | Abertura e retomada de sessões | Dados |
| **4 Transporte** | Para qual programa? Chegou tudo? | TCP, UDP, portas | Segmento |
| **3 Rede** | Para qual rede e por qual caminho? | IP, ICMP, roteador | Pacote |
| **2 Enlace** | Para qual vizinho neste trecho? | Ethernet, MAC, switch, VLAN | Quadro |
| **1 Física** | Como o bit vira sinal? | Cabo, fibra, rádio, conector | Bits |

De baixo para cima, uma frase para decorar: **F**ísica, **E**nlace, **R**ede, **T**ransporte, **S**essão, **A**presentação, **A**plicação.

## O modelo TCP/IP é o que roda de verdade

A internet usa o modelo **TCP/IP**, mais enxuto. As camadas 5, 6 e 7 viram uma só, porque na prática o próprio programa cuida das três.

| TCP/IP | Equivale no OSI |
| Aplicação | 5, 6 e 7 |
| Transporte | 4 |
| Internet | 3 |
| Acesso à rede | 1 e 2 |

No dia a dia as pessoas misturam os dois: dizem "problema de camada 7" para aplicação e "switch de camada 2". Acostume-se com os números do OSI.

{{lab:camadas}}

## Encapsulamento: uma caixa dentro da outra

Ao enviar, os dados descem as camadas. Cada uma acrescenta o seu **cabeçalho**, uma etiqueta com as informações de que precisa:

1. O navegador gera os **dados** ("quero a página de pedidos").
2. O transporte põe portas e numeração: vira **segmento**.
3. A rede põe IP de origem e destino: vira **pacote**.
4. O enlace põe MAC de origem e destino e um código de verificação no fim: vira **quadro**.
5. A física transforma tudo em sinal.

Quem recebe faz o contrário, abrindo caixa por caixa. Isso se chama **desencapsulamento**.

## A regra de ouro: o MAC muda, o IP permanece

Guarde esta frase, porque ela explica metade do curso. O **IP de destino** diz o ponto final da viagem e segue igual até lá. O **MAC de destino** diz só o próximo vizinho e é trocado em cada roteador. A exceção do IP é quando há **NAT**, que você verá no módulo 16.

Acompanhe um pacote real, salto a salto. Preste atenção ao que muda.

{{lab:viagem}}

## Usar o modelo para diagnosticar

Suba de baixo para cima, uma pergunta por camada:

1. **Física**: há luz de link? O cabo está conectado? O Wi-Fi está associado?
2. **Enlace**: a porta está na VLAN certa? O MAC aparece no switch?
3. **Rede**: tem IP válido? O gateway responde ao ping?
4. **Transporte**: a porta do serviço está acessível?
5. **Aplicação**: o serviço responde? O nome resolve? A senha está certa?

Se uma camada funciona, todas as de baixo também funcionam. Um ping que responde já provou cabo, switch, IP e rota de uma vez. Por isso, quem tem pressa começa pelo meio: testa a camada 3 e decide se sobe ou desce. É a técnica de **dividir ao meio**.

> Na prática: Na próxima vez que um chamado disser "sistema fora", escreva em qual camada está a sua hipótese antes de agir. "Ping no servidor responde, porta 443 não: camada 4 para cima, não é cabo." Só essa frase já muda como outros técnicos leem o seu chamado.
`,
fey: ['Explique o que é encapsulamento e por que o endereço MAC muda durante o caminho, mas o IP de destino não.', 'Encapsular é acrescentar um cabeçalho por camada ao enviar: segmento com portas, pacote com IPs, quadro com MACs. O IP de destino identifica o ponto final, então permanece até chegar. O MAC identifica só o próximo vizinho naquele trecho, então cada roteador descarta o quadro recebido e monta outro com os MACs do trecho seguinte.'],
quiz: [
['O ping para o servidor responde, mas o sistema web dele não abre. Onde concentrar a investigação?', 'Da camada 4 para cima: porta, serviço e aplicação', 'Na camada 1: cabo e conector', 'Na camada 2: switch e tabela MAC', 'Na camada 3: endereço IP e rota', 'O ping prova que as camadas 1, 2 e 3 funcionam. Sobram porta, serviço e aplicação.'],
['Um pacote atravessa três roteadores, sem NAT. O que é refeito em cada um?', 'O quadro, com novos MACs de origem e destino', 'O pacote, com um novo IP de destino a cada salto', 'A porta de destino', 'Os dados da aplicação', 'O roteador remove o quadro recebido e cria outro para o próximo trecho. IP, portas e dados seguem.'],
['Qual é a unidade de dados da camada de rede?', 'Pacote', 'Quadro', 'Segmento', 'Bit', 'Segmento na 4, pacote na 3, quadro na 2, bits na 1.'],
['Um switch comum, que decide pelo endereço MAC, trabalha em qual camada?', 'Enlace (2)', 'Física (1)', 'Rede (3)', 'Transporte (4)', 'MAC é endereço de enlace. Quem decide por IP é o roteador, na camada 3.'],
['Qual sequência descreve o encapsulamento no envio?', 'Dados, segmento, pacote, quadro, bits', 'Bits, quadro, pacote, segmento, dados', 'Dados, pacote, segmento, quadro, bits', 'Quadro, pacote, segmento, dados, bits', 'Descendo as camadas: transporte, rede, enlace e física. A ordem inversa é o desencapsulamento.'],
['No modelo TCP/IP, a camada de Aplicação corresponde a quais camadas do OSI?', '5, 6 e 7', 'Apenas a 7', '4 e 5', '6 e 7', 'Sessão, apresentação e aplicação ficam com o próprio programa.'],
['A luz da porta do switch está apagada com o PC ligado. Qual o primeiro passo?', 'Verificar cabo, conector e porta, pois é camada física', 'Trocar o servidor DNS, pois a luz depende da resolução', 'Reinstalar o navegador do usuário', 'Alterar a máscara de sub-rede', 'Sem link não há camada nenhuma acima funcionando. Comece pelo que é físico.']],
cards: [['Camadas do OSI, de baixo para cima', 'Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação.'], ['Unidade de cada camada: 4, 3, 2 e 1', 'Segmento, pacote, quadro e bits.'], ['O que muda a cada roteador: MAC ou IP?', 'Os MACs. O IP de destino permanece até o fim (salvo NAT).'], ['Se o ping responde, que camadas estão boas?', 'Física, enlace e rede (1, 2 e 3) entre os dois pontos.'], ['O que é encapsulamento?', 'Cada camada acrescenta o próprio cabeçalho aos dados que recebeu da camada de cima.']] });

M({ id: 'm03', n: 3, lv: 1, min: 120, t: 'Cabos, fibra e equipamentos', sub: 'A camada física: onde mora boa parte dos problemas mais teimosos.',
cena: 'A empresa vai mudar de sala e pediu 12 pontos de rede, um rack e telefones IP. O eletricista perguntou qual cabo comprar. A resposta certa agora evita anos de lentidão inexplicável.',
body: R`
## O cabo de par trançado

O cabo comum de rede tem **8 fios em 4 pares**. Cada par é trançado porque dois fios enrolados recebem a mesma interferência, e o equipamento cancela o que chega igual nos dois. Destorcer demais na ponta estraga essa proteção. As cores deste curso são as desses quatro pares.

**UTP** não tem blindagem e serve para quase todo escritório. **STP/FTP** tem malha ou folha metálica, para perto de motores e cabos elétricos, e precisa de aterramento correto para valer a pena.

| Categoria | Velocidade típica | Distância | Uso |
| **Cat5e** | 1 Gbps (2,5 Gbps em muitos casos) | 100 m | Instalações existentes |
| **Cat6** | 1 Gbps; 10 Gbps em trechos curtos | 100 m; até cerca de 55 m em 10 Gbps | Padrão atual de escritório |
| **Cat6A** | 10 Gbps | 100 m | Servidores, Wi-Fi novo, obras novas |

O limite de **100 metros** vale para o canal inteiro: normalmente 90 m de cabo na parede mais 10 m de cordões nas pontas. Passou disso, use um switch no meio ou fibra.

## A ordem dos fios

Existem dois padrões de montagem do conector **RJ45**: T568A e **T568B**, o mais comum no Brasil comercial. O importante é usar **o mesmo nas duas pontas**. Com padrões diferentes em cada ponta você faz um cabo **crossover**, necessário antigamente para ligar equipamentos iguais. Hoje quase todas as portas se ajustam sozinhas (**Auto-MDIX**).

{{lab:cabo}}

> Pegadinha: Um cabo com um par rompido pode continuar funcionando, só que a **100 Mbps** em vez de 1 Gbps, porque 100 Mbps usa apenas dois pares. Usuário reclamando de lentidão em uma única mesa? Veja a velocidade do link antes de qualquer outra coisa.

## Fibra óptica

A fibra leva luz em vez de eletricidade. Não sofre interferência elétrica, vai muito mais longe e isola eletricamente os prédios, o que protege contra raios.

- **Multimodo (OM3, OM4)**: núcleo maior, distâncias de centenas de metros, dentro do prédio. Capa normalmente azul-água.
- **Monomodo (OS2)**: núcleo finíssimo, quilômetros, operadoras e ligação entre prédios. Capa normalmente amarela.

O conector mais comum em equipamentos é o **LC**. A fibra entra no switch por um módulo encaixável, o **SFP** (1 Gbps) ou **SFP+** (10 Gbps). Os módulos das duas pontas precisam combinar em tipo de fibra e comprimento de onda.

> Cuidado: Nunca olhe para a ponta de uma fibra ligada. O laser é invisível e pode ferir a retina sem você sentir. E limpe o conector: poeira é causa comum de enlace óptico instável.

## Os equipamentos e o que cada um decide

| Equipamento | Decide com base em | Papel |
| **Hub** | Nada, repete para todos | Obsoleto |
| **Switch** | Endereço MAC | Liga dispositivos da mesma rede |
| **Roteador** | Endereço IP | Liga redes diferentes |
| **Ponto de acesso (AP)** | Associação sem fio | Leva a rede cabeada para o rádio |
| **Firewall** | Regras de segurança | Permite ou bloqueia o tráfego |
| **Modem / ONU** | Sinal da operadora | Converte o sinal da rua para Ethernet |

O aparelho que a operadora instala em casa costuma ser tudo isso em uma caixa só. Em empresa, separamos as funções para crescer e isolar defeitos.

## PoE: energia pelo cabo de rede

Com **PoE**, o switch alimenta telefones IP, câmeras e pontos de acesso pelo próprio cabo de rede.

| Padrão | Potência na porta do switch |
| 802.3af (PoE) | 15,4 W |
| 802.3at (PoE+) | 30 W |
| 802.3bt (PoE++) | 60 W ou 90 W |

Olhe também o **orçamento PoE** do switch: um modelo de 24 portas com 190 W totais não alimenta 24 dispositivos de 15 W ao mesmo tempo.

## Duplex, velocidade e erros

Em **full-duplex** os dois lados falam ao mesmo tempo. Em **half-duplex**, um por vez. As portas negociam isso sozinhas. Se alguém fixa a velocidade em uma ponta e deixa a outra automática, surge o **duplex mismatch**: o link sobe, o ping funciona e tudo fica lento, com colisões e erros subindo no contador da porta.

A regra: **as duas pontas em automático, ou as duas fixas iguais**.

## Rack, patch panel e etiqueta

Do ponto na parede, o cabo vai até o **patch panel** no rack e termina ali, fixo. Do patch panel ao switch usa-se um cordão curto, o **patch cord**. Assim você muda alguém de porta sem mexer no cabo da parede.

- Etiquete as duas pontas com o mesmo código, por exemplo [[A-07]].
- Mantenha cabo de rede afastado de cabo elétrico, e cruze a 90 graus quando precisar.
- Ligue os equipamentos em **nobreak**, com aterramento.

> Na prática: No Windows, rode no PowerShell [[Get-NetAdapter]] e olhe a coluna LinkSpeed. Se a sua mesa mostra 100 Mbps com switch e placa gigabit, desconfie do cabo.
`,
fey: ['Um usuário tem link ativo e ping respondendo, mas copiar arquivos é dez vezes mais lento que na mesa ao lado. Quais causas físicas você investigaria e por quê?', 'Primeiro a velocidade negociada do link: um par rompido ou conector mal feito derruba de 1 Gbps para 100 Mbps, exatamente dez vezes. Depois, duplex mismatch, que gera erros e colisões mesmo com ping normal. Para testar, troco o patch cord, uso outra porta do switch e olho os contadores de erro da porta.'],
quiz: [
['Uma única mesa conecta a 100 Mbps, com placa e switch gigabit. Causa mais provável?', 'Cabo ou conector com par danificado', 'Servidor DNS lento', 'Falta de memória no computador', 'Internet contratada de 100 Mbps', '1 Gbps precisa dos quatro pares. Com um par ruim, o link cai para 100 Mbps, que usa dois.'],
['Você precisa ligar dois galpões a 300 metros. Qual a melhor escolha?', 'Fibra óptica', 'Cabo Cat6 em um lance único', 'Cabo Cat5e blindado', 'Dois cabos Cat6A emendados', 'Cobre vai a 100 m. Fibra cobre a distância e ainda isola eletricamente os prédios.'],
['Um lado da ligação está fixo em 1000/full e o outro em automático, com lentidão e erros na porta. O que corrigir?', 'Deixar as duas pontas com a mesma configuração', 'Trocar o endereço IP dos equipamentos', 'Aumentar a potência PoE', 'Desativar o servidor DHCP', 'Configurações diferentes causam duplex mismatch. Ambas automáticas ou ambas fixas iguais.'],
['Um switch tem 24 portas PoE+ e orçamento de 180 W. Quantos APs de 25 W ele alimenta ao mesmo tempo?', '7', '24', '12', '30', '180 dividido por 25 dá 7,2. O orçamento total limita antes do número de portas.'],
['Qual equipamento liga duas redes IP diferentes?', 'Roteador', 'Hub', 'Switch de camada 2', 'Patch panel', 'O roteador decide pelo IP e encaminha entre redes. O switch de camada 2 só conhece MAC.'],
['Para que serve o patch panel?', 'Organizar e terminar o cabeamento fixo, permitindo manobras com cordões curtos', 'Distribuir endereços IP para os pontos', 'Amplificar o sinal dos cabos longos antes de entregá-lo ao switch central', 'Bloquear acesso não autorizado', 'Ele é passivo: só termina os cabos da parede e facilita trocar de porta.'],
['Fibra de capa amarela, usada pela operadora por quilômetros, costuma ser:', 'Monomodo', 'Multimodo OM3', 'Coaxial', 'Par trançado blindado', 'Monomodo alcança quilômetros e normalmente tem capa amarela.']],
cards: [['Distância máxima do canal de par trançado', '100 metros, contando os cordões.'], ['Padrão T568B, pinos 1 a 8', 'Branco-laranja, laranja, branco-verde, azul, branco-azul, verde, branco-marrom, marrom.'], ['Multimodo ou monomodo para quilômetros?', 'Monomodo.'], ['O que é duplex mismatch?', 'Pontas com duplex diferente. O link sobe, mas há erros, colisões e lentidão.'], ['Potência na porta: 802.3af, at e bt', '15,4 W, 30 W e 60 ou 90 W.'], ['O que é SFP?', 'Módulo encaixável que dá a uma porta de switch uma interface de fibra ou cobre.']] });

M({ id: 'm04', n: 4, lv: 1, min: 150, t: 'Ethernet, MAC e switch', sub: 'Como os vizinhos se encontram dentro da mesma rede.',
cena: 'O switch chegou e os cinco PCs estão ligados nele. Tudo funciona e ninguém configurou nada. Como ele soube para onde mandar cada coisa?',
body: R`
## Endereço MAC: a identidade da placa

Cada interface de rede tem um **endereço MAC** de 48 bits, escrito em hexadecimal: [[3C-52-82-01-77-AA]]. Os três primeiros bytes (**OUI**) identificam o fabricante. É por isso que um inventário consegue dizer "isto é uma impressora Brother" só pelo MAC.

Hexadecimal usa 16 símbolos, de 0 a 9 e de A a F, porque cada um representa exatamente 4 bits. Seis bytes viram 12 símbolos.

> Pegadinha: O MAC pode ser alterado por software. Celulares e o Windows chegam a usar MAC aleatório no Wi-Fi por privacidade. Portanto, liberar acesso só pela lista de MACs é organização, não segurança.

## O quadro Ethernet

| Campo | Tamanho | Para que serve |
| MAC destino | 6 bytes | Quem deve receber |
| MAC origem | 6 bytes | Quem enviou |
| Tipo | 2 bytes | O que vem dentro (0x0800 é IPv4, 0x0806 é ARP) |
| Dados | 46 a 1500 bytes | Normalmente o pacote IP |
| FCS | 4 bytes | Verificação de erro |

O máximo de dados, 1500 bytes, é o famoso **MTU**. Se o FCS não bate, o quadro é descartado em silêncio e o contador de erros da porta sobe.

## Unicast, broadcast e multicast

- **Unicast**: para um destinatário.
- **Broadcast**: para todos, com destino [[FF-FF-FF-FF-FF-FF]].
- **Multicast**: para um grupo interessado, como algumas transmissões de vídeo.

O conjunto de dispositivos que recebe o mesmo broadcast é o **domínio de broadcast**. Switches repassam broadcast. **Roteadores não**. Guarde isso: é a razão de existir sub-rede e VLAN.

## O switch aprende olhando a origem

O switch mantém uma **tabela MAC** (também chamada CAM) que relaciona endereço, VLAN e porta. O trabalho dele cabe em quatro regras:

1. **Aprender**: anota o MAC de **origem** e a porta por onde o quadro entrou.
2. **Encaminhar**: se conhece o MAC de **destino**, envia só naquela porta.
3. **Inundar**: se não conhece, ou se é broadcast, envia em todas as portas, menos na de entrada.
4. **Esquecer**: sem ver um MAC por um tempo (300 segundos é o comum), apaga a linha.

Faça a experiência: envie de A para B, depois de B para A, e envie de novo de A para B. Compare quem recebe em cada vez.

{{lab:switch}}

Repare que um hub mandava tudo para todos, sempre. Qualquer um podia escutar a conversa alheia, e todos disputavam o mesmo meio. Com switch, cada porta é seu próprio **domínio de colisão** e a colisão deixou de ser assunto do dia a dia.

## ARP: a ponte entre IP e MAC

As aplicações usam IP. O quadro exige MAC. Quem descobre um a partir do outro é o **ARP**.

{{seq:arp}}

E quando o destino está em **outra rede**? O PC não procura o MAC do servidor distante, porque o broadcast não chegaria lá. Ele faz ARP pelo **gateway** e entrega o quadro a ele. Foi isso que você viu na viagem do pacote.

~~~
C:\> arp -a

Interface: 192.168.10.21
  Endereço IP           Endereço físico       Tipo
  192.168.10.1          a4-2b-b0-10-00-01     dinâmico
  192.168.10.50         00-1b-a9-c4-10-10     dinâmico
~~~

## Usar MAC e ARP no diagnóstico

- **Não há ARP do gateway**: problema na camada 2 (cabo, porta, VLAN) ou gateway desligado.
- **Dois IPs com o mesmo MAC**: pode ser um roteador com vários endereços, ou um ataque de ARP spoofing.
- **O mesmo IP alternando entre dois MACs**: conflito de IP.
- **Achar onde um equipamento está plugado**: descubra o MAC pelo ARP, depois procure o MAC na tabela do switch. Ele diz a porta.

> Na prática: Rode [[ping]] no IP da sua impressora e depois [[arp -a]]. Copie os três primeiros bytes do MAC e pesquise "OUI" na internet. Confira se o fabricante bate com a impressora.
`,
fey: ['Descreva o que um switch recém-ligado faz com o primeiro quadro que recebe do PC-A para o PC-B, e o que muda quando o B responde.', 'Ele anota o MAC do A na porta de entrada. Como não conhece o B, inunda: envia em todas as outras portas. Só o B aceita. Quando o B responde, o switch aprende a porta do B e, como já conhece o A, entrega só na porta dele. Dali em diante a conversa é direta nos dois sentidos.'],
quiz: [
['O switch aprende em que porta está um dispositivo a partir de qual campo?', 'MAC de origem do quadro que entra', 'MAC de destino do quadro que entra', 'IP de origem do pacote', 'Resposta do servidor DHCP', 'Quem entrou por aquela porta mostrou o próprio MAC como origem.'],
['O destino de um quadro não está na tabela MAC. O que o switch faz?', 'Envia em todas as portas da VLAN, menos a de entrada', 'Descarta o quadro', 'Pergunta o MAC ao roteador e espera a resposta', 'Devolve o quadro ao remetente', 'Isso é a inundação (flooding) de unicast desconhecido.'],
['Um PC quer acessar um servidor em outra rede. Por qual endereço ele faz ARP?', 'Pelo IP do gateway padrão', 'Pelo IP do servidor distante', 'Pelo IP do servidor DNS', 'Pelo próprio IP', 'O broadcast do ARP não atravessa roteador. O quadro deve ir para o gateway.'],
['Qual equipamento limita o alcance do broadcast?', 'Roteador', 'Switch sem VLAN', 'Hub', 'Patch panel', 'Broadcast fica dentro do domínio de camada 2. O roteador é a fronteira.'],
['Em arp -a, o IP do gateway aparece com o mesmo MAC de um notebook qualquer. O que suspeitar?', 'ARP spoofing: alguém se passando pelo gateway', 'Cache de DNS cheio', 'Cabo com par rompido', 'Servidor DHCP sem endereços livres', 'O gateway deveria ter o MAC do roteador. Um notebook ali indica interceptação.'],
['Quantos bits tem um endereço MAC?', '48', '32', '64', '128', 'Seis bytes, 48 bits. IPv4 tem 32 e IPv6 tem 128.'],
['Você sabe o IP de uma câmera e quer descobrir em que porta do switch ela está. Qual caminho?', 'Achar o MAC pelo ARP e procurar esse MAC na tabela do switch', 'Procurar o IP da câmera diretamente na tabela MAC do switch', 'Consultar o registro DNS da câmera', 'Desligar as portas uma a uma até ela sumir', 'O switch de camada 2 conhece MACs, não IPs. O ARP faz a tradução.']],
cards: [['O que o ARP faz?', 'Descobre o endereço MAC de um IP que está na mesma rede.'], ['MAC de broadcast', 'FF-FF-FF-FF-FF-FF'], ['As quatro ações do switch', 'Aprender pela origem, encaminhar, inundar o desconhecido, esquecer após um tempo.'], ['O que é domínio de broadcast?', 'O conjunto de dispositivos que recebe o mesmo broadcast. O roteador é a fronteira.'], ['O que é OUI?', 'Os três primeiros bytes do MAC, que identificam o fabricante.'], ['MTU padrão da Ethernet', '1500 bytes de dados por quadro.']] });

M({ id: 'm05', n: 5, lv: 1, min: 150, t: 'Endereço IPv4', sub: 'Binário sem trauma, máscara, gateway e endereços especiais.',
cena: 'Alguém ligou uma impressora com IP 192.168.1.50 na rede 192.168.10.0. O cabo está bom, a luz acende e ninguém consegue imprimir. Para entender o porquê, é preciso olhar o endereço por dentro.',
body: R`
## Um IP são 32 bits

O endereço IPv4 é um número de **32 bits**, escrito em quatro grupos de 8, os **octetos**. Cada octeto vai de 0 a 255 porque 8 bits permitem 256 combinações.

Dentro do octeto, cada posição vale o dobro da vizinha da direita:

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

Some os valores onde há 1: 128 + 64 = **192**. É só isso. Para fazer o contrário, vá da esquerda para a direita perguntando "cabe?". Exemplo com 168: cabe 128 (sobra 40), não cabe 64, cabe 32 (sobra 8), não cabe 16, cabe 8 (sobra 0). Resultado: [[10101000]].

## A máscara separa rede de host

Todo IP tem duas partes: a que identifica a **rede** e a que identifica o **host** dentro dela. Quem marca a fronteira é a **máscara de sub-rede**: bits 1 são rede, bits 0 são host.

~~~
IP       192.168.10.57   11000000.10101000.00001010.00111001
Máscara  255.255.255.0   11111111.11111111.11111111.00000000
Rede     192.168.10.0    11000000.10101000.00001010.00000000
~~~

O jeito curto de escrever é o **prefixo CIDR**: a quantidade de bits 1. [[255.255.255.0]] é [[/24]].

> Analogia: Em um telefone com DDD, o 34 diz a região e o resto diz o aparelho. A máscara é a marca que mostra onde termina o DDD. A diferença é que aqui essa fronteira pode ficar em qualquer posição.

Clique nos bits, arraste a máscara e observe o que acontece com a faixa de hosts.

{{lab:bits}}

## Dois endereços de cada rede são reservados

- **Endereço de rede**: todos os bits de host em 0. Dá nome à rede. Ex.: [[192.168.10.0]].
- **Broadcast**: todos os bits de host em 1. Fala com todos. Ex.: [[192.168.10.255]].

Por isso um /24 tem 256 endereços e **254 hosts utilizáveis**. A conta geral é 2 elevado aos bits de host, menos 2.

## A decisão que todo computador toma

Antes de enviar qualquer coisa, o PC compara a rede dele com a do destino, usando a **própria máscara**:

- **Mesma rede**: descobre o MAC por ARP e entrega direto.
- **Outra rede**: entrega ao **gateway padrão**, o roteador da rede dele.

Agora a impressora faz sentido. Com IP 192.168.1.50/24, ela está em outra rede lógica. O PC 192.168.10.21 manda o pedido ao gateway, que não conhece a rede 192.168.1.0. O cabo é o mesmo, mas as redes não.

> Pegadinha: O gateway precisa estar na **mesma rede** do host. Um PC 192.168.10.21/24 com gateway 192.168.1.1 nunca sai, porque para chegar ao gateway ele precisaria de um gateway.

## Públicos, privados e especiais

Endereços **públicos** são únicos na internet e distribuídos pelas operadoras. Os **privados** (RFC 1918) podem ser usados por qualquer um dentro de casa e não circulam na internet:

| Faixa privada | Prefixo | Onde aparece |
| 10.0.0.0 a 10.255.255.255 | /8 | Empresas grandes, nuvem |
| 172.16.0.0 a 172.31.255.255 | /12 | Empresas, Docker |
| 192.168.0.0 a 192.168.255.255 | /16 | Casas e escritórios |

E os especiais que você vai ver em chamados:

- [[127.0.0.1]] (**loopback**): o próprio computador. Testa se o TCP/IP local funciona.
- [[169.254.x.x]] (**APIPA**): o Windows não recebeu resposta de DHCP e inventou um IP. É o sintoma, não a causa.
- [[100.64.0.0/10]] (**CGNAT**): a operadora está compartilhando um IP público entre clientes. Serviços como o Tailscale também usam endereços desta faixa.
- [[0.0.0.0]]: "ainda não tenho endereço" ou, em rotas, "qualquer destino".

As antigas **classes** A, B e C ainda aparecem em provas e conversas, mas o mundo usa CIDR desde os anos 1990. A máscara não é deduzida do primeiro número.

## Fixo ou automático

Servidores, impressoras, switches e roteadores precisam de endereço que não muda. Computadores de usuário recebem do **DHCP**. O melhor dos dois mundos é a **reserva no DHCP**: o servidor entrega sempre o mesmo IP para aquele MAC, e tudo fica documentado em um lugar só.

> Na prática: Rode [[ipconfig /all]]. Identifique IP, máscara, gateway, DNS e se o DHCP está habilitado. Escreva qual é o endereço de rede e o broadcast da sua rede. Confira no simulador.
`,
fey: ['O PC tem IP 192.168.10.21, máscara 255.255.255.0 e precisa falar com 192.168.10.90 e com 8.8.8.8. Como ele decide o que fazer em cada caso?', 'Ele aplica a própria máscara aos dois endereços. O 192.168.10.90 fica na mesma rede, 192.168.10.0, então ele descobre o MAC por ARP e entrega direto pelo switch. O 8.8.8.8 está em outra rede, então ele descobre o MAC do gateway e entrega a ele o pacote, que mantém 8.8.8.8 como IP de destino.'],
quiz: [
['Um usuário está com IP 169.254.83.12. O que isso indica?', 'O computador não recebeu resposta do servidor DHCP', 'A internet da operadora caiu', 'O DNS está com registro errado', 'O computador recebeu um IP público', 'APIPA é o endereço que o Windows inventa quando o DHCP não responde. Investigue cabo, VLAN e servidor DHCP.'],
['Quantos hosts utilizáveis tem uma rede /24?', '254', '256', '255', '252', 'São 8 bits de host: 256 endereços, menos o de rede e o de broadcast.'],
['Qual destes é um endereço privado?', '172.20.5.9', '172.40.5.9', '8.8.4.4', '192.169.1.10', 'A faixa privada 172 vai só de 172.16 a 172.31. E 192.169 não é 192.168.'],
['PC em 192.168.10.21/24 com gateway 192.168.1.1. O que acontece?', 'Fala com a própria rede, mas não sai para outras', 'Não fala com ninguém', 'Funciona normalmente', 'Acessa a internet, mas não fala com a própria rede', 'O gateway está fora da rede do PC, então ele não consegue entregar nada ao roteador. A rede local continua funcionando.'],
['Quanto é 11000000 em decimal?', '192', '128', '224', '96', '128 + 64 = 192.'],
['O que a máscara de sub-rede define?', 'Quais bits do IP são da rede e quais são do host', 'Quem pode acessar o computador', 'A velocidade máxima da interface', 'O caminho até a internet', 'Bits 1 da máscara marcam a rede. Bits 0 marcam o host.'],
['Uma impressora 192.168.1.50/24 foi ligada no switch da rede 192.168.10.0/24. Por que ninguém imprime?', 'Ela está em outra rede lógica, apesar de dividir o mesmo switch', 'O switch bloqueia impressoras por padrão', 'O IP dela é público e por isso o roteador o descarta na LAN', 'O MAC dela está duplicado', 'Estar no mesmo switch não basta: IP e máscara precisam colocar os dois na mesma rede.']],
cards: [['As três faixas de IP privado', '10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16.'], ['O que significa 169.254.x.x?', 'APIPA: o cliente não obteve resposta de DHCP.'], ['Fórmula de hosts utilizáveis', '2 elevado aos bits de host, menos 2.'], ['Quando o PC usa o gateway?', 'Quando o destino está em outra rede, segundo a própria máscara.'], ['Valores dos bits de um octeto', '128, 64, 32, 16, 8, 4, 2, 1'], ['127.0.0.1', 'Loopback, o próprio computador.']] });

M({ id: 'm06', n: 6, lv: 1, min: 210, t: 'Sub-redes sem medo', sub: 'Cortar uma rede no tamanho certo, de cabeça.',
cena: 'A empresa cresceu para quatro setores. A diretoria não quer que o Wi-Fi de visitantes enxergue o financeiro. Você tem uma única rede, 192.168.10.0/24, e precisa dividi-la.',
body: R`
## Por que dividir

- **Segurança**: entre redes diferentes o tráfego passa por um roteador ou firewall, e ali você decide o que pode.
- **Desempenho**: menos broadcast por rede.
- **Organização**: pelo IP você sabe de que setor ou unidade se trata.

Dividir é **emprestar bits do host para a rede**. Cada bit emprestado dobra o número de sub-redes e corta pela metade o tamanho de cada uma.

## A tabela que resolve quase tudo

| Prefixo | Fim da máscara | Salto | Hosts utilizáveis | Sub-redes em um /24 |
| /24 | 0 | 256 | 254 | 1 |
| /25 | 128 | 128 | 126 | 2 |
| /26 | 192 | 64 | 62 | 4 |
| /27 | 224 | 32 | 30 | 8 |
| /28 | 240 | 16 | 14 | 16 |
| /29 | 248 | 8 | 6 | 32 |
| /30 | 252 | 4 | 2 | 64 |

Olhe as colunas: o salto cai pela metade a cada linha e **256 menos o fim da máscara dá o salto**. Se souber o salto, sabe o resto.

## O método do salto, em três passos

Pergunta: a que rede pertence **192.168.10.77/27**?

1. **Salto**: /27 termina em 224. 256 − 224 = **32**.
2. **Conte de 32 em 32**: 0, 32, **64**, 96… O 77 está entre 64 e 96.
3. **Escreva**: rede [[192.168.10.64]], broadcast um antes do próximo bloco, [[192.168.10.95]]. Hosts de [[.65]] a [[.94]].

Outra: **10.0.5.200/22**. Agora a fronteira está no terceiro octeto. A máscara é 255.255.**252**.0, então o salto é 256 − 252 = 4 **no terceiro octeto**: 0, **4**, 8. O 5 está entre 4 e 8. Rede [[10.0.4.0]], broadcast [[10.0.7.255]].

> Pegadinha: Quando o corte é no terceiro octeto, o último octeto vai inteiro de 0 a 255. Endereços como 10.0.5.0 e 10.0.5.255 são hosts perfeitamente válidos em um /22.

Agora pratique até ficar automático. Dez acertos seguidos é uma boa meta.

{{lab:subrede}}

## Escolher o tamanho a partir da necessidade

O caminho inverso é o que você usa em projeto: "preciso de 50 hosts". Procure na tabela o menor bloco que comporta: 62 hosts, **/26**. Conte também o gateway, a impressora e o crescimento. Se hoje são 28 pessoas em um /27 (30 hosts), a rede nasce lotada.

## VLSM: cada setor com o seu tamanho

**VLSM** é usar máscaras diferentes dentro da mesma rede. A regra que evita sobreposição: **aloque do maior para o menor**.

Vendas 60, Administrativo 25, TI 10 e um enlace entre roteadores com 2:

| Setor | Precisa | Rede | Hosts |
| Vendas | 60 | 192.168.10.0/26 | .1 a .62 |
| Administrativo | 25 | 192.168.10.64/27 | .65 a .94 |
| TI | 10 | 192.168.10.96/28 | .97 a .110 |
| Enlace | 2 | 192.168.10.112/30 | .113 e .114 |

Sobrou de .116 em diante para o futuro. Teste as suas ideias:

{{lab:vlsm}}

> Curiosidade: Em enlaces ponto a ponto dá para usar **/31**, com exatamente dois endereços e nenhum desperdício. E **/32** representa um único host, muito usado em rotas e regras de firewall.

## Sumarização: o caminho contrário

Quatro redes seguidas, 192.168.0.0/24 até 192.168.3.0/24, podem ser descritas como uma só: [[192.168.0.0/22]]. Isso encolhe a tabela de rotas e as regras de firewall. Funciona quando as redes são vizinhas, a quantidade é potência de 2 e a primeira começa em um múltiplo do tamanho do bloco.

## Um plano de endereços que cabe na cabeça

Em empresas de verdade, espaço privado sobra. Muita gente evita cortar pequeno e usa um /24 por setor, com o número da VLAN no terceiro octeto:

| VLAN | Uso | Rede |
| 10 | Administrativo | 10.1.10.0/24 |
| 20 | Vendas | 10.1.20.0/24 |
| 30 | Servidores | 10.1.30.0/24 |
| 99 | Gerência | 10.1.99.0/24 |

O segundo octeto identifica a unidade: 10.**1** matriz, 10.**2** filial. Quem lê 10.2.20.15 já sabe: filial, Vendas.

> Na prática: Desenhe no papel o plano da Empresa XYZ com matriz, uma filial e cinco setores. Guarde. Você vai implementar esse plano nos módulos de VLAN, de Windows Server e no projeto final.
`,
fey: ['Explique, como se fosse para um colega, como descobrir de cabeça a rede e o broadcast de 192.168.10.77/27.', 'O /27 termina em 224. O salto é 256 menos 224, ou seja, 32. Conto de 32 em 32: 0, 32, 64, 96. O 77 cai entre 64 e 96, então a rede é 192.168.10.64. O broadcast é o último antes do próximo bloco: 192.168.10.95. Os hosts vão de .65 a .94, 30 no total.'],
quiz: [
['Qual é o endereço de rede de 192.168.10.150/26?', '192.168.10.128', '192.168.10.64', '192.168.10.150', '192.168.10.192', 'Salto 64: 0, 64, 128, 192. O 150 está no bloco que começa em 128.'],
['Qual o broadcast de 192.168.10.150/26?', '192.168.10.191', '192.168.10.255', '192.168.10.192', '192.168.10.159', 'O próximo bloco começa em 192. O broadcast é o anterior, 191.'],
['Você precisa de uma sub-rede para 50 hosts. Qual o menor bloco que serve?', '/26', '/27', '/25', '/28', '/27 tem 30 hosts e não basta. /26 tem 62.'],
['Os hosts 192.168.10.30/28 e 192.168.10.35/28 estão na mesma rede?', 'Não, estão em blocos vizinhos', 'Sim, porque ambos são 192.168.10', 'Sim, porque a máscara é igual', 'Só se o gateway for o mesmo', 'Salto 16: o 30 está no bloco 16 a 31 e o 35 no bloco 32 a 47.'],
['Quantos hosts utilizáveis há em um /22?', '1022', '510', '254', '2046', '10 bits de host: 1024 menos 2.'],
['No VLSM, por que alocar primeiro as maiores redes?', 'Para que os blocos comecem em múltiplos do próprio tamanho, sem sobreposição', 'Porque as redes maiores precisam ficar nos endereços mais rápidos do roteador', 'Porque o DHCP exige essa ordem', 'Para economizar portas de switch', 'Começando pelo maior, os seguintes sempre cabem alinhados no espaço que sobra.'],
['Qual prefixo resume 10.1.8.0/24, 10.1.9.0/24, 10.1.10.0/24 e 10.1.11.0/24?', '10.1.8.0/22', '10.1.8.0/23', '10.1.0.0/16', '10.1.8.0/21', 'São 4 redes /24, ou seja, 2 bits a menos: /22. Um /21 incluiria outras quatro que não são suas.'],
['O IP 10.0.5.255/22 pode ser usado em um computador?', 'Sim, está no meio da faixa 10.0.4.0 a 10.0.7.255', 'Não, todo endereço terminado em 255 é broadcast', 'Não, 10.0.5.255 é endereço público', 'Só em roteadores', 'O broadcast deste /22 é 10.0.7.255. Quem decide é a máscara, não o final do número.']],
cards: [['Salto e hosts do /26', 'Salto 64, 62 hosts.'], ['Salto e hosts do /27', 'Salto 32, 30 hosts.'], ['Salto e hosts do /28', 'Salto 16, 14 hosts.'], ['Como achar o salto pela máscara?', '256 menos o octeto da máscara onde está o corte.'], ['Regra do VLSM', 'Aloque da maior para a menor rede.'], ['Máscara de /22 e quantidade de hosts', '255.255.252.0, 1022 hosts.'], ['Para que servem /30, /31 e /32?', '/30: enlace com 2 hosts. /31: enlace ponto a ponto sem desperdício. /32: um único host.']] });
