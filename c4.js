// Nível 4: Segurança e carreira.
M({ id: 'm22', n: 22, lv: 4, min: 120, t: 'Pensar em segurança', sub: 'Risco, prioridade e o vocabulário que abre portas.',
cena: 'O dono pergunta: "somos pequenos, quem vai querer nos atacar?". Você tem cinco minutos e nenhum orçamento garantido.',
body: R`
## O que estamos protegendo

Toda decisão de segurança protege pelo menos um destes três pilares, a **tríade CID**:

- **Confidencialidade**: só vê quem pode. Quebra: vazamento da base de clientes.
- **Integridade**: só altera quem pode, e dá para perceber. Quebra: boleto com conta trocada.
- **Disponibilidade**: funciona quando preciso. Quebra: servidor cifrado ou link derrubado.

Os três brigam entre si. Um servidor desligado em um cofre é confidencial e inútil. Segurança é equilíbrio, e quem define o ponto é o negócio.

## Ameaça, vulnerabilidade e risco

- **Ativo**: o que tem valor. Ex.: o banco do ERP.
- **Ameaça**: quem ou o que pode causar dano. Ex.: grupo de ransomware, enchente.
- **Vulnerabilidade**: a fraqueza. Ex.: VPN sem atualização e sem MFA.
- **Risco**: probabilidade de a ameaça explorar a fraqueza, vezes o **impacto**.
- **Controle**: o que reduz o risco.

> Analogia: A bicicleta é o ativo. O ladrão é a ameaça. O cadeado frouxo é a vulnerabilidade. Deixá-la na estação à noite aumenta o risco. O cadeado bom é o controle.

Voltando à pergunta do dono: a maior parte dos ataques é **automatizada e oportunista**. Robôs varrem a internet inteira atrás de uma fraqueza, sem olhar o tamanho da empresa. Empresa pequena não é alvo por ser importante. É alvo por ser **possível**.

## O que fazer com cada risco

1. **Mitigar**: aplicar controles.
2. **Transferir**: seguro, contrato com fornecedor.
3. **Evitar**: parar de fazer a atividade.
4. **Aceitar**: conviver, com registro e assinatura de quem pode decidir.

Risco aceito sem registro não é decisão. É esquecimento.

## Os princípios que você vai repetir a carreira inteira

- **Menor privilégio**: só o acesso necessário, só pelo tempo necessário.
- **Defesa em profundidade**: camadas. Quando uma falhar, a próxima segura.
- **Negar por padrão**: liberar o que se conhece, em vez de bloquear o que se teme.
- **Separação de funções**: quem pede não aprova.
- **Reduzir a superfície de ataque**: o que não existe não é invadido.
- **Presumir a violação**: planeje como se alguém já estivesse dentro.

Obscuridade (trocar a porta do RDP, esconder o SSID) diminui ruído, mas não conta como controle.

## Tipos de controle

| | Exemplo técnico | Exemplo administrativo | Exemplo físico |
| **Preventivo** | Firewall, MFA | Política de senhas | Fechadura do rack |
| **Detectivo** | Logs, SIEM | Auditoria | Câmera |
| **Corretivo** | Restaurar backup | Plano de resposta | Extintor |

Empresas gastam quase tudo em prevenção e descobrem tarde que não **viram** a invasão.

## Referências que o mercado usa

- **NIST CSF 2.0**: seis funções: Governar, Identificar, Proteger, Detectar, Responder, Recuperar.
- **CIS Controls**: lista **priorizada** e prática. O grupo IG1 é o melhor ponto de partida para empresa pequena.
- **ISO/IEC 27001**: sistema de gestão certificável, exigido em contratos.
- **MITRE ATT&CK**: catálogo de técnicas usadas em ataques reais.

## LGPD: o que a infraestrutura precisa saber

A **LGPD** (Lei 13.709/2018) protege dados de pessoas físicas. Nome, CPF, e-mail, localização e até IP podem ser **dados pessoais**. Saúde, biometria e religião são **sensíveis**, com regras mais rígidas.

- **Controlador** decide sobre o uso dos dados. **Operador** trata em nome dele. Uma empresa de software que hospeda dados de clientes costuma ser operadora.
- Incidente com risco relevante exige comunicação à **ANPD** e aos titulares. O regulamento da ANPD fixou o prazo em **três dias úteis**.
- Para a infraestrutura isso vira: saber onde estão os dados, quem acessa, guardar logs, cifrar, descartar mídia corretamente e ter processo de resposta.

Isto é uma visão geral para o trabalho técnico. Decisões jurídicas passam pelo encarregado de dados e pelo advogado da empresa.

## As cinco medidas com melhor retorno

1. **MFA** em e-mail, VPN e administração.
2. **Backup** imutável e testado.
3. **Atualizações** rápidas no que está exposto.
4. **Contas de administrador** separadas das de uso diário.
5. **EDR** nas máquinas e alguém olhando os alertas.

> Na prática: Escolha três ativos do lugar onde você trabalha ou da sua casa. Para cada um escreva ameaça, vulnerabilidade, impacto e o controle que você aplicaria primeiro. É uma análise de risco de verdade. Guarde só para você: ela é um mapa de fraquezas.
`,
fey: ['Responda ao dono que diz "somos pequenos, ninguém vai nos atacar", em termos de negócio.', 'A maioria dos ataques é automática: robôs procuram qualquer sistema exposto, sem escolher tamanho. O que pesa é a consequência. Se o ERP parar três dias, quanto deixamos de faturar? E se vazar dado de cliente, há obrigação legal e perda de confiança. Proponho começar pelo que custa pouco e evita muito: MFA, backup imutável testado, atualizações e contas de administrador separadas.'],
quiz: [
['Um ransomware cifra o servidor de arquivos. Qual pilar é atingido de imediato?', 'Disponibilidade', 'Autenticidade', 'Irretratabilidade', 'Escalabilidade', 'Os dados deixam de estar acessíveis. Se também foram copiados, a confidencialidade cai junto.'],
['VPN sem atualização e sem MFA é um exemplo de:', 'Vulnerabilidade', 'Ameaça', 'Impacto', 'Controle', 'É a fraqueza. A ameaça é quem a explora.'],
['A empresa contrata seguro cibernético. Que tratamento de risco é esse?', 'Transferir', 'Evitar', 'Aceitar', 'Ignorar', 'Parte do prejuízo financeiro passa a um terceiro. A responsabilidade continua sua.'],
['Um usuário recebe acesso só às pastas que usa. Qual princípio foi aplicado?', 'Menor privilégio', 'Separação de funções', 'Defesa em profundidade', 'Obscuridade', 'Se a conta for comprometida, o estrago fica limitado.'],
['Uma câmera na sala do rack é um controle:', 'Detectivo e físico', 'Preventivo e técnico', 'Corretivo e administrativo', 'Preventivo e administrativo', 'Ela registra o que ocorreu. Também intimida, mas a função principal é detectar.'],
['Qual referência oferece uma lista priorizada e prática para começar em empresa pequena?', 'CIS Controls, grupo IG1', 'MITRE ATT&CK', 'RFC 1918', 'IEEE 802.1Q', 'O IG1 reúne a higiene essencial. O ATT&CK descreve técnicas de ataque.'],
['Mudar a porta do RDP exposto de 3389 para 50001 resolve a segurança?', 'Não, só reduz ruído. O serviço continua exposto', 'Sim, porque ninguém descobre a porta', 'Sim, desde que a porta seja ímpar', 'Não, porque RDP só funciona na 3389', 'Varreduras encontram o serviço em qualquer porta. Use VPN com MFA.']],
cards: [['Tríade CID', 'Confidencialidade, Integridade, Disponibilidade.'], ['Fórmula mental de risco', 'Probabilidade de a ameaça explorar a vulnerabilidade, vezes o impacto.'], ['Quatro tratamentos de risco', 'Mitigar, transferir, evitar e aceitar.'], ['Funções do NIST CSF 2.0', 'Governar, Identificar, Proteger, Detectar, Responder, Recuperar.'], ['Menor privilégio', 'Só o acesso necessário, só pelo tempo necessário.'], ['Controlador x operador na LGPD', 'Controlador decide sobre os dados. Operador trata em nome dele.']] });

M({ id: 'm23', n: 23, lv: 4, min: 150, t: 'Como os ataques acontecem', sub: 'Conhecer o caminho do invasor para saber onde cortá-lo.',
cena: 'Uma colega abriu um "boleto atualizado" na terça. Na sexta, todos os servidores estavam cifrados. O que aconteceu nesses três dias, e em quantos pontos dava para ter parado?',
body: R`
## Um ataque é uma sequência

Filmes mostram um golpe instantâneo. Na vida real são **etapas**, muitas vezes ao longo de dias. Cada etapa é uma chance de defesa.

| Etapa | O que acontece | Onde você corta |
| **Acesso inicial** | Phishing, senha vazada, serviço exposto sem correção | MFA, filtro de e-mail, atualização |
| **Execução** | Um script ou programa roda | EDR, bloqueio de macros, controle de aplicativos |
| **Persistência** | Cria conta, tarefa agendada, serviço | Monitorar criação de contas e tarefas |
| **Elevação** | Vira administrador | Menor privilégio, LAPS, correções |
| **Movimento lateral** | Pula de máquina em máquina por SMB, RDP, WinRM | **Segmentação**, contas separadas |
| **Comando e controle** | Conversa com o servidor do atacante | Filtro de saída, DNS monitorado |
| **Exfiltração** | Copia os dados para fora | Alerta de volume de saída |
| **Impacto** | Cifra, apaga, chantageia | Backup imutável, plano de resposta |

O **MITRE ATT&CK** cataloga essas táticas e as técnicas de cada uma, com códigos como T1566 (phishing).

> Na prática: Quem cuida de rede tem papel decisivo em três delas: movimento lateral, comando e controle e exfiltração. São os próximos módulos.

## Engenharia social: o ataque às pessoas

- **Phishing**: mensagem em massa. **Spear phishing**: sob medida para você. **Smishing** e **vishing**: SMS e telefone.
- **BEC**: e-mail do "diretor" pedindo transferência urgente, às vezes da caixa verdadeira dele, já invadida.
- **Fadiga de MFA**: dezenas de pedidos de aprovação até alguém tocar em "sim".
- **ClickFix**: página que manda "provar que é humano" colando um comando no Executar do Windows.

O padrão é o mesmo: **urgência, autoridade e um desvio do processo normal**. A defesa que funciona é o processo: mudança de conta bancária só com confirmação por telefone conhecido. E canal fácil para reportar, sem bronca.

## Ataques a senhas

- **Força bruta**: muitas senhas em uma conta.
- **Password spraying**: **uma** senha comum em **muitas** contas, para não bloquear nenhuma. Nos logs, uma falha por usuário, em sequência.
- **Credential stuffing**: senhas vazadas de outros sites. Funciona porque pessoas repetem.
- **Pass-the-hash**: usa o hash guardado na memória sem saber a senha. Por isso um administrador de domínio **nunca** deve logar em um PC comum.

## Ataques na rede local

{{seq:arpspoof}}

- **DHCP falso**: entrega gateway e DNS do atacante. Defesa: DHCP snooping.
- **Envenenamento de nomes (LLMNR/NBT-NS)**: um PC pergunta por um nome que não existe, e o atacante responde "sou eu", recebendo o hash. Defesa: desligar os dois por GPO.
- **VLAN hopping**: explora trunk negociado automaticamente e VLAN nativa. Defesa: portas de usuário em access fixo e nativa sem uso.
- **Evil twin**: AP falso. Defesa: validação de certificado.

## DDoS: disponibilidade sob ataque

- **Volumétrico**: enche o link. Muitas vezes por **amplificação**: pergunta pequena com origem falsificada para servidores abertos de DNS ou NTP, que mandam a resposta grande à vítima.
- **De protocolo**: esgota tabelas, como o SYN flood.
- **De aplicação**: pedidos pesados que parecem legítimos.

Seu firewall não salva um link já cheio. A proteção contra volume fica **antes** de você: na operadora ou em um serviço especializado.

## Malware em uma linha cada

**Vírus** anexa-se a arquivos. **Worm** se espalha sozinho pela rede. **Trojan** se passa por algo útil. **Infostealer** rouba senhas e **sessões** do navegador, e uma sessão roubada dispensa até o MFA. **Ransomware** cifra e chantageia, quase sempre depois de copiar os dados (**dupla extorsão**).

## Refazendo a sexta-feira

Boleto falso, script executado, senha do administrador local igual em todos os PCs, salto até o servidor, conta de administrador do domínio na memória, backup apagado, dados copiados, tudo cifrado. Cortes possíveis: bloqueio de script, **LAPS**, VLAN com regras, conta de domínio protegida, backup imutável, alerta de 11 GB saindo de madrugada. **Bastava um**.

> Cuidado: Testar técnicas de ataque em sistemas sem autorização por escrito é crime no Brasil (Lei 12.737/2012 e art. 154-A do Código Penal). Estude em laboratório próprio e em plataformas feitas para isso, como TryHackMe e Hack The Box.
`,
fey: ['Por que se diz que o defensor não precisa impedir todas as etapas de um ataque, e o que isso muda no planejamento?', 'O ataque é uma cadeia: se um elo falha, o invasor não chega ao objetivo. Então vale espalhar controles por etapas diferentes em vez de apostar tudo no e-mail ou no firewall de borda. Também muda o foco: além de prevenir a entrada, é preciso dificultar o movimento interno e detectar cedo, porque entre a entrada e o impacto há tempo para reagir.'],
quiz: [
['Nos logs, 180 usuários tiveram exatamente uma falha de senha em 10 minutos, vindas do mesmo IP. O que é?', 'Password spraying', 'Força bruta em uma conta', 'SYN flood', 'ARP spoofing', 'Uma senha comum testada em muitas contas, para não acionar o bloqueio.'],
['Qual controle limita mais diretamente o movimento lateral?', 'Segmentação de rede com regras entre as VLANs', 'Certificado HTTPS em todos os sites internos', 'Aumento do link de internet', 'Registro SPF', 'Se um PC de vendas não alcança SMB e RDP dos outros, a infecção para ali.'],
['O e-mail do diretor pede uma transferência urgente e sigilosa. Qual a melhor defesa?', 'Confirmar por outro canal já conhecido, como parte do processo', 'Responder ao e-mail pedindo confirmação', 'Verificar se há erro de português', 'Conferir se o nome e a assinatura do remetente estão certos', 'A caixa pode estar invadida, e o texto pode ser perfeito. O processo é que protege.'],
['Por que um administrador de domínio não deve logar em PCs comuns?', 'A credencial dele fica na memória e pode ser roubada dali', 'O PC fica mais lento', 'A GPO de usuário deixa de ser aplicada naquele PC', 'O Kerberos não permite', 'Um PC infectado viraria o domínio inteiro.'],
['Um ataque volumétrico encheu o link da empresa. Onde ele deve ser contido?', 'Na operadora ou em serviço antes do link', 'No firewall da empresa, com uma regra', 'No antivírus dos PCs', 'No servidor DHCP', 'Quando o pacote chega ao seu firewall, o link já foi consumido.'],
['Um infostealer roubou os cookies de sessão do navegador. Por que o MFA não impediu o acesso?', 'A sessão roubada já estava autenticada', 'O MFA só funciona em celulares', 'O cookie contém a senha em texto', 'O MFA expira a cada hora', 'Por isso é preciso revogar sessões, e não apenas trocar a senha.'],
['O que caracteriza a dupla extorsão?', 'Cifrar os dados e ameaçar publicar a cópia roubada', 'Pedir resgate em duas moedas', 'Atacar duas empresas ao mesmo tempo', 'Cifrar o mesmo arquivo duas vezes', 'Backup resolve a primeira ameaça, não a segunda.']],
cards: [['Spraying x força bruta', 'Spraying: uma senha em muitas contas. Força bruta: muitas senhas em uma conta.'], ['Movimento lateral', 'O invasor pula de uma máquina para outra dentro da rede.'], ['Defesa contra envenenamento de LLMNR e NBT-NS', 'Desativar os dois protocolos por GPO.'], ['O que é MITRE ATT&CK?', 'Catálogo de táticas e técnicas usadas em ataques reais.'], ['Os três sinais de engenharia social', 'Urgência, autoridade e desvio do processo normal.'], ['O que é BEC?', 'Fraude por e-mail corporativo, como o falso pedido de transferência do diretor.'], ['O que é comando e controle (C2)?', 'Canal pelo qual a máquina infectada recebe ordens do atacante.']] });

M({ id: 'm24', n: 24, lv: 4, min: 180, t: 'Firewall e segmentação', sub: 'Escrever regras que protegem sem parar a empresa.',
cena: 'O firewall antigo tem 340 regras. A de número 12 é "qualquer para qualquer, permitir, temporária", criada em 2019. Ninguém tem coragem de apagar.',
body: R`
## O que o firewall enxerga

| Geração | Decide por |
| **Filtro de pacotes (ACL)** | IP, porta e protocolo, pacote a pacote |
| **Stateful** | O mesmo, mais o **estado** da conexão: a resposta de uma conversa permitida passa sozinha |
| **NGFW** | O mesmo, mais aplicação, usuário, IPS, reputação e inspeção TLS |
| **WAF** | Conteúdo HTTP, para proteger aplicações web |

Com um firewall stateful você libera só a **ida**. Em uma ACL simples de roteador, precisa pensar também na volta.

## A anatomia de uma regra

**Origem, destino, serviço, ação, registro e justificativa.** Três leis:

1. A leitura é **de cima para baixo** e a **primeira que casar decide**. O resto é ignorado.
2. No fim existe uma **negação implícita**.
3. Específicas em cima, amplas embaixo.

{{lab:firewall}}

> Pegadinha: Regra ampla acima de regra específica cria uma regra **sombreada**: existe, parece certa e nunca é usada. Regras com contador zerado há meses são candidatas à remoção.

## ACL no estilo Cisco

~~~
ip access-list extended VENDAS-IN
 permit tcp 10.1.20.0 0.0.0.255 host 10.1.30.8 eq 443
 permit udp 10.1.20.0 0.0.0.255 host 10.1.30.10 eq 53
 permit udp any any eq 67
 deny   ip  10.1.20.0 0.0.0.255 10.0.0.0 0.255.255.255 log
 permit ip  10.1.20.0 0.0.0.255 any
interface vlan 20
 ip access-group VENDAS-IN in
~~~

**Standard** olha só a origem e fica perto do destino. **Extended** olha origem, destino e porta e fica perto da origem. Leia a de cima: Vendas usa o ERP por HTTPS e o DNS, não alcança mais nada interno e sai para a internet.

## Segmentar por função e risco

| Zona | Quem vive ali | Pode falar com |
| Usuários | Estações | Aplicações em portas específicas, internet |
| Servidores | ERP, arquivos | O estritamente necessário entre si |
| **DMZ** | O que a internet acessa | Banco específico, uma porta |
| Gerência | Switches, hipervisores, firewall | Só a partir da estação de administração |
| IoT e câmeras | Dispositivos sem atualização | O gravador e nada mais |
| Visitantes | Celulares | Só a internet |
| Backup | Repositórios | Inicia as conexões. Ninguém entra |

**DMZ** é a zona de sacrifício: se o site for invadido, o atacante cai em uma sala sem portas para dentro.

**Microssegmentação** leva a regra até cada máquina. No Windows você já tem a ferramenta: o firewall local, por GPO, bloqueando SMB e RDP **entre estações**. Custa zero e trava boa parte do movimento lateral.

## Não esqueça a saída

Muita empresa controla a entrada e libera **tudo para fora**. Pois é por ali que o malware chama o atacante e que os dados vazam. Comece por: servidores só acessam o que precisam, DNS só pelos seus servidores, SMB (445) nunca sai para a internet.

## IDS, IPS e inspeção TLS

**IDS** observa e avisa. **IPS** fica no caminho e bloqueia. Comece em modo de alerta, ajuste os falsos positivos e só então bloqueie.

A maior parte do tráfego é cifrada. Para ver dentro, o firewall faz **inspeção TLS**: abre, analisa e cifra de novo, usando um certificado que os PCs confiam. Exige exceções (bancos, saúde), aviso aos usuários e cuidado legal.

## Limpar as 340 regras

1. Exporte e faça backup.
2. Ligue o registro nas regras suspeitas e observe 30 a 60 dias.
3. **Desative** antes de apagar, com data anotada.
4. Para a "qualquer-qualquer": veja nos logs o que ela realmente carrega, crie regras específicas acima e acompanhe o contador cair até zero.
5. Toda regra nova nasce com dono, motivo e, se temporária, **data de validade**.

> Na prática: No laboratório, instale o **OPNsense** ou o **pfSense** e reproduza as três missões do simulador com VMs de verdade. É a etapa 8 do Laboratório real, que vem logo depois desta aula na trilha.
`,
fey: ['Como você eliminaria, com segurança, uma regra "qualquer para qualquer, permitir" de um firewall em produção?', 'Não apago direto. Ligo o log nela e observo por algumas semanas para descobrir que fluxos reais dependem dela. Para cada fluxo legítimo, crio uma regra específica acima, com origem, destino, serviço e dono. Conforme os fluxos passam a casar nas novas, o contador da regra ampla cai. Quando zera, desativo em uma janela combinada, com plano de volta, e só depois de um período removo.'],
quiz: [
['Regra 1: permitir LAN para Servidores, qualquer serviço. Regra 2: negar LAN para Servidores, RDP. O que acontece com o RDP?', 'Passa, porque a regra 1 casa primeiro', 'É bloqueado pela regra 2', 'É bloqueado pela negação implícita', 'Passa só na primeira vez', 'A regra 2 está sombreada. Inverta a ordem ou restrinja a regra 1.'],
['O que um firewall stateful faz com a resposta de uma conexão permitida?', 'Deixa passar, porque conhece o estado da conexão', 'Bloqueia até haver uma regra de volta', 'Envia ao administrador para aprovar', 'Converte em UDP', 'Ele mantém uma tabela de conexões ativas.'],
['Onde colocar o servidor web que os clientes acessam pela internet?', 'Na DMZ', 'Na VLAN de usuários', 'Na VLAN de gerência', 'Junto ao controlador de domínio', 'Assim, uma invasão do site não dá acesso direto à rede interna.'],
['Qual medida gratuita reduz bastante o movimento lateral entre estações Windows?', 'Bloquear SMB e RDP de entrada entre estações pelo firewall local via GPO', 'Trocar o papel de parede por GPO', 'Aumentar a concessão do DHCP para os PCs não trocarem de endereço', 'Desativar o firewall do Windows', 'Estações raramente precisam conversar entre si nessas portas.'],
['Qual a diferença entre IDS e IPS?', 'IDS alerta. IPS fica no caminho e pode bloquear', 'IDS é pago. IPS é gratuito', 'IDS é para Wi-Fi. IPS é para cabo', 'IDS cifra. IPS decifra', 'O IPS mal ajustado pode derrubar tráfego legítimo.'],
['Por que filtrar o tráfego de saída?', 'Malware usa a saída para receber ordens e enviar dados', 'Para a internet ficar mais rápida', 'Porque a operadora exige o registro desse tráfego', 'Para economizar IP público', 'Entrada bem fechada não impede um PC infectado de ligar para fora.'],
['Uma ACL estendida deve ficar, em geral:', 'Perto da origem do tráfego', 'Perto do destino do tráfego', 'Só no link de internet', 'No servidor DNS', 'Ela é específica o bastante para descartar cedo, sem gastar rede à toa.']],
cards: [['Como o firewall lê as regras?', 'De cima para baixo. A primeira que casar decide.'], ['Negação implícita', 'O que não foi permitido por nenhuma regra é bloqueado no fim.'], ['Regra sombreada', 'Nunca é usada porque uma mais ampla, acima, casa antes.'], ['O que é DMZ?', 'Zona separada para serviços acessados pela internet.'], ['IDS x IPS', 'IDS detecta e avisa. IPS bloqueia no caminho.'], ['ACL standard x extended', 'Standard: só origem, perto do destino. Extended: origem, destino e porta, perto da origem.'], ['Stateful', 'Acompanha o estado das conexões e permite as respostas.']] });

M({ id: 'm25', n: 25, lv: 4, min: 150, t: 'Criptografia, certificados e VPN', sub: 'O suficiente para configurar certo e explicar por quê.',
cena: 'A filial precisa usar o ERP da matriz, e quinze pessoas trabalham de casa. Tudo passa pela internet, onde qualquer um pode escutar.',
body: R`
## Três ferramentas, três usos

**Simétrica**: a mesma chave cifra e decifra. Rápida. **AES** é o padrão. O desafio é entregar a chave ao outro lado.

**Assimétrica**: um **par** de chaves. O que uma faz, só a outra desfaz. A pública pode ser divulgada, a privada nunca. **RSA** e **curvas elípticas**. Lenta, usada para trocar chaves e assinar.

**Hash**: impressão digital de tamanho fixo. Não tem volta. Mudou um bit, muda tudo. **SHA-256** é o comum. MD5 e SHA-1 estão quebrados para segurança.

> Analogia: A chave pública é um cadeado aberto que você distribui. Qualquer um tranca a caixa com ele. Só você, com a chave privada, abre.

| Quero | Uso |
| Que só você leia | Cifro com a **sua** chave pública |
| Provar que fui eu | Assino com a **minha** chave privada |
| Saber se mudou | Comparo o hash |

Na prática se combina: a assimétrica troca uma chave de sessão e a simétrica cifra o volume. É o que o TLS faz. Trocas **efêmeras** dão **sigilo futuro**: roubar a chave do servidor amanhã não abre as conversas gravadas hoje.

**Senhas** não se cifram, guardam-se com hash **lento e com sal**: Argon2, bcrypt ou PBKDF2. O sal impede que senhas iguais tenham hashes iguais.

> Curiosidade: Computadores quânticos grandes poderiam quebrar RSA e curvas elípticas. O NIST publicou em 2024 os primeiros padrões **pós-quânticos**, como o ML-KEM, e navegadores já os usam em conjunto com os clássicos. O AES-256 segue considerado adequado.

## PKI: de onde vem a confiança

Uma **autoridade certificadora (CA)** assina certificados. A cadeia vai da **raiz**, que o sistema já confia, passa pela **intermediária** e chega ao **servidor**.

- Site público: CA pública. O Let's Encrypt emite de graça e renova sozinho.
- Uso interno (Wi-Fi Enterprise, 802.1X): CA própria, como o **AD CS**, com a raiz distribuída por GPO.
- **CSR** é o pedido: leva a chave pública e os nomes. A privada fica no servidor.
- **Revogação**: CRL e OCSP.

A validade máxima de certificados públicos está **encolhendo por etapas**: 200 dias desde março de 2026, 100 a partir de março de 2027 e 47 a partir de março de 2029. Renovação manual deixou de ser viável. **Automatize com ACME.**

## VPN: um túnel sobre a rede dos outros

| | Site a site | Acesso remoto |
| Liga | Redes inteiras | Uma pessoa |
| Quem monta | Firewalls das pontas | Programa no notebook |
| Comum | IPsec | IPsec, TLS ou WireGuard |

{{seq:ipsec}}

As peças do **IPsec**: **IKEv2** negocia e troca chaves (UDP 500 e 4500). **ESP** cifra e autentica os dados. **AH** só autentica e caiu em desuso.

**WireGuard** é mais novo, enxuto e rápido, com cifras fixas e chaves por equipamento, sobre UDP. O Tailscale é construído sobre ele: automatiza a troca de chaves e atravessa NAT.

## O roteiro do túnel que não sobe

1. As pontas se alcançam? UDP 500 e 4500 liberadas?
2. **Fase 1** falhou: chave compartilhada, cifras, versão do IKE ou identidade diferentes.
3. **Fase 1 sobe e a 2 não**: redes locais e remotas não espelhadas.
4. Túnel no ar **sem tráfego**: rota ausente, regra de firewall ou NAT aplicado ao tráfego da VPN.
5. Ping passa e arquivo grande trava: **MTU**. Ajuste o MSS para algo como 1360.

~~~
ping -f -l 1472 10.1.0.8     1472 + 28 de cabeçalho = 1500
ping -f -l 1372 10.1.0.8     diminua até passar e descubra o MTU real
~~~

> Pegadinha: Matriz e filial com a mesma rede 192.168.0.0/24 não se roteiam. É por isso que o plano de endereços do módulo 6 vale tanto. E fuja de 192.168.0.0/24 e 192.168.1.0/24 na empresa: são as redes da casa de quase todo funcionário.

## Túnel total ou dividido

**Full tunnel**: tudo passa pela empresa. Mais controle, mais carga. **Split tunnel**: só o tráfego corporativo. Mais leve, menos visibilidade. É decisão de risco, não de gosto.

E uma verdade incômoda: a VPN é uma porta da empresa na internet. Mantenha o equipamento **atualizado** e exija **MFA**. Appliances de VPN desatualizados estão entre as entradas favoritas de ransomware.

> Na prática: Rode [[Get-FileHash arquivo.iso]] no PowerShell e compare com o SHA-256 publicado pelo fabricante. Agora você sabe por que esse número está lá.
`,
fey: ['Explique, sem fórmulas, como dois lados criam uma chave secreta em uma rede que todos escutam e para que serve o certificado nisso.', 'Cada lado gera um par temporário e envia só a parte pública. Combinando a própria parte privada com a pública recebida, os dois chegam ao mesmo segredo, que nunca trafegou. Quem escuta vê apenas as partes públicas e não consegue refazer a conta. O certificado resolve outro problema: garante que a parte pública recebida é mesmo do servidor e não de alguém no meio, porque vem assinada por uma autoridade em que o sistema confia.'],
quiz: [
['Para que só a Ana leia sua mensagem, você cifra com:', 'A chave pública da Ana', 'A sua chave privada', 'A chave privada da Ana', 'O hash da mensagem', 'Só a chave privada correspondente, que está com a Ana, abre.'],
['Você assina um documento usando:', 'A sua chave privada', 'A sua chave pública', 'A chave pública do destinatário', 'Uma senha compartilhada', 'Todos verificam com a sua pública. Só você poderia ter assinado.'],
['A fase 1 do IPsec sobe e a fase 2 falha. O suspeito principal é:', 'Redes locais e remotas que não se espelham nas duas pontas', 'Chave pré-compartilhada errada', 'Porta UDP 500 bloqueada em um dos dois firewalls', 'Certificado do site vencido', 'Se a fase 1 subiu, chave e porta estão boas. A fase 2 trata das redes protegidas.'],
['Pela VPN o ping funciona, mas cópias de arquivos grandes travam. O que investigar?', 'MTU e MSS', 'Registro MX', 'Conta do usuário', 'Prioridade do STP', 'O cabeçalho do túnel reduz o espaço útil. Pacotes cheios são descartados.'],
['Por que usar sal ao guardar senhas?', 'Para senhas iguais gerarem hashes diferentes', 'Para poder recuperar a senha original', 'Para o login ficar mais rápido', 'Para a senha caber no banco', 'Isso inutiliza tabelas de hashes prontos e obriga a atacar uma a uma.'],
['O que o CSR contém?', 'A chave pública e os nomes para os quais se pede o certificado', 'A chave privada do servidor, protegida pela senha da CA', 'A senha da autoridade certificadora', 'A lista de certificados revogados', 'A chave privada nunca sai do servidor.'],
['Matriz e filial usam 192.168.1.0/24. O que acontece com a VPN entre elas?', 'O roteamento falha, pois cada lado acha que o outro é local', 'Funciona melhor, pois os PCs passam a ser vizinhos', 'Só o DNS deixa de funcionar', 'O IKE recusa a chave', 'Redes sobrepostas exigem renumerar ou aplicar NAT dentro do túnel.']],
cards: [['Simétrica x assimétrica', 'Simétrica: uma chave, rápida (AES). Assimétrica: par de chaves, para troca e assinatura (RSA, curvas).'], ['Cifrar e assinar: qual chave?', 'Cifrar com a pública do destinatário. Assinar com a sua privada.'], ['Portas do IPsec com IKE', 'UDP 500 e 4500 (com NAT).'], ['O que é sigilo futuro?', 'Chaves de sessão efêmeras: roubar a chave do servidor não abre conversas antigas.'], ['Sintoma clássico de MTU em VPN', 'Ping passa, mas transferências grandes travam.'], ['ACME', 'Protocolo que automatiza emissão e renovação de certificados.'], ['Full tunnel x split tunnel', 'Full: todo o tráfego pela empresa. Split: só o corporativo.']] });

M({ id: 'm26', n: 26, lv: 4, min: 150, t: 'Identidade e Zero Trust', sub: 'Quando o perímetro some, quem é você passa a ser a fronteira.',
cena: 'Metade da equipe trabalha de casa, o e-mail está na nuvem e o ERP vai pelo mesmo caminho. O firewall do escritório protege cada vez menos coisas.',
body: R`
## AAA: três perguntas

- **Autenticação**: quem é você?
- **Autorização**: o que você pode?
- **Contabilização** (accounting): o que você fez?

Dois protocolos carregam isso para equipamentos de rede:

| | RADIUS | TACACS+ |
| Transporte | UDP 1812 e 1813 | TCP 49 |
| Cifra | Só a senha | O corpo inteiro |
| Melhor para | Acesso à rede: Wi-Fi, VPN, 802.1X | Administração de equipamentos, comando a comando |

No mundo Microsoft, o papel **NPS** é o servidor RADIUS ligado ao AD.

## Fatores de autenticação

Algo que você **sabe** (senha), **tem** (celular, chave), **é** (biometria). MFA é combinar fatores **diferentes**. Duas senhas não são MFA.

Do mais fraco ao mais forte:

1. SMS: sujeito a troca de chip.
2. Código no aplicativo (TOTP): bom, mas a pessoa pode digitá-lo em um site falso.
3. Notificação com **número para digitar**: resiste à aprovação por cansaço.
4. **FIDO2 e passkeys**: a chave só responde ao site verdadeiro. **Resistente a phishing.**

Qualquer MFA é muito melhor que nenhum. Para administradores, vá direto ao último.

## Senhas em termos atuais

As recomendações do NIST mudaram o costume: **comprimento** vale mais que símbolos obrigatórios, **sem troca periódica** sem motivo e com bloqueio de senhas **já vazadas**. Trocar a cada 30 dias produz Senha@01, Senha@02. Ofereça um **cofre de senhas** e exija troca quando houver sinal de comprometimento.

## 802.1X: identidade na tomada de rede

{{seq:dot1x}}

Com **NAC** você acrescenta a saúde do dispositivo: tem antivírus, está atualizado, é da empresa? Impressoras e câmeras que não falam 802.1X entram por **MAB** (pelo MAC), em VLAN bem restrita, já que MAC se falsifica.

## Contas privilegiadas

- **Duas contas** por administrador: [[marina.souza]] para o dia a dia e [[adm-marina.souza]] para administrar.
- **Modelo em níveis**: conta que administra o domínio só entra em controladores de domínio. Conta de servidor não entra em estação.
- **LAPS**: senha de administrador local **única e rotativa** por máquina. Acaba com o "mesma senha em todos os PCs".
- **PAM / JIT**: privilégio sob pedido, por tempo limitado, com gravação.
- **Contas de serviço**: use **gMSA**, em que o próprio AD troca a senha. Nada de [[svc_backup]] com senha de 2017 em Administradores do Domínio.
- **Conta de emergência** (break glass): uma ou duas, senha longa em cofre físico e alerta em qualquer uso.

## Zero Trust sem marketing

O modelo antigo é um castelo: difícil de entrar, livre por dentro. O **Zero Trust** parte de três ideias:

1. **Verifique explicitamente**: identidade, dispositivo, local e comportamento, a cada acesso.
2. **Menor privilégio**, pelo menor tempo.
3. **Presuma a violação**: segmente e registre.

Não é um produto que se compra. É uma direção. O caminho realista:

- MFA para todos.
- Inventário e saúde dos dispositivos.
- **Acesso condicional**: "e-mail só com MFA e dispositivo em conformidade. De país inesperado, bloquear".
- **ZTNA** no lugar da VPN ampla: a pessoa alcança **uma aplicação**, não a rede inteira.
- Segmentação interna.

## Federação: um login para tudo

**SSO** permite entrar uma vez e usar vários sistemas. Por baixo:

- **SAML**: mais antigo, XML, muito usado em sistemas corporativos.
- **OAuth 2.0**: **autorização**, "este app pode ler minha agenda".
- **OpenID Connect**: **autenticação** sobre o OAuth, o "Entrar com…".

O **Microsoft Entra ID** (antigo Azure AD) faz esse papel na nuvem e se integra ao AD local pelo Entra Connect.

> Pegadinha: Entra ID não é "o Active Directory na nuvem". Ele não tem OU, GPO nem Kerberos clássico. Fala SAML e OpenID Connect. São produtos diferentes que se complementam.

## O ciclo de vida da pessoa

**Entrou**: acesso pelo grupo da função. **Mudou de área**: o acesso antigo **sai**. É o passo que todos esquecem e que cria usuários com poder acumulado. **Saiu**: conta desativada **no mesmo dia**, sessões revogadas, equipamento devolvido. Revise acessos a cada semestre com os gestores.

> Na prática: Ative MFA nas suas contas pessoais mais importantes: e-mail primeiro, porque ele redefine todas as outras. Use aplicativo ou passkey em vez de SMS e guarde os códigos de recuperação fora do celular.
`,
fey: ['Explique Zero Trust para um gerente que acredita que "comprar um produto Zero Trust" resolve.', 'Zero Trust é um princípio: estar na rede da empresa não dá confiança automática. Cada acesso é verificado por identidade, dispositivo e contexto, com o mínimo de permissão, e o ambiente é dividido para limitar o estrago. Produtos ajudam em partes, mas o caminho é uma sequência: MFA para todos, controle dos dispositivos, acesso condicional, segmentação e revisão de permissões. Dá para começar com o que já temos.'],
quiz: [
['Senha mais PIN memorizado é MFA?', 'Não, são dois fatores do mesmo tipo (algo que você sabe)', 'Sim, porque são duas informações secretas diferentes', 'Sim, se o PIN tiver seis dígitos', 'Não, porque PIN não é seguro', 'MFA exige tipos diferentes: saber, ter ou ser.'],
['Qual método resiste melhor a páginas falsas de login?', 'FIDO2 ou passkey', 'SMS', 'Código TOTP', 'Pergunta de segurança', 'A credencial é vinculada ao domínio verdadeiro e não responde ao falso.'],
['Que problema o LAPS resolve?', 'A mesma senha de administrador local em todos os PCs', 'A falta de licenças do Windows', 'A lentidão do login no domínio pela manhã', 'A expiração de certificados', 'Cada máquina passa a ter senha própria, trocada periodicamente.'],
['Em um 802.1X, quem decide se o dispositivo entra?', 'O servidor RADIUS', 'O switch', 'O próprio notebook', 'O servidor DHCP', 'O switch só encaminha a conversa e aplica a resposta.'],
['Funcionário passou de Vendas para Compras. Qual o erro mais comum?', 'Adicionar o acesso novo sem remover o antigo', 'Desativar a conta antiga e criar outra', 'Pedir nova senha', 'Trocar o computador', 'O acúmulo de privilégios cria usuários com acesso demais.'],
['Qual protocolo é de autenticação, usado em "Entrar com…"?', 'OpenID Connect', 'OAuth 2.0 puro', 'SNMPv3', 'RADIUS', 'OAuth autoriza acesso a recursos. O OpenID Connect acrescenta a identidade.'],
['Qual a vantagem do ZTNA sobre a VPN tradicional?', 'Dá acesso a uma aplicação específica, não à rede inteira', 'Dispensa autenticação quando o dispositivo é conhecido', 'Funciona sem internet', 'Substitui o backup', 'Uma credencial roubada alcança muito menos.']],
cards: [['O que é AAA?', 'Autenticação, Autorização e Contabilização.'], ['RADIUS x TACACS+', 'RADIUS: UDP, acesso à rede. TACACS+: TCP 49, administração de equipamentos.'], ['MFA resistente a phishing', 'FIDO2 e passkeys.'], ['O que é LAPS?', 'Senha de administrador local única e rotativa por máquina.'], ['Três ideias do Zero Trust', 'Verificar explicitamente, menor privilégio, presumir a violação.'], ['Entra ID é o AD na nuvem?', 'Não. Sem OU e GPO, usa SAML e OpenID Connect. Complementa o AD.'], ['OAuth x OpenID Connect', 'OAuth autoriza. OpenID Connect autentica.']] });

M({ id: 'm27', n: 27, lv: 4, min: 120, t: 'Endurecer e corrigir', sub: 'Hardening, vulnerabilidades e a arte de priorizar.',
cena: 'O relatório de vulnerabilidades chegou: 1.284 itens, 97 críticos. A equipe é você e mais uma pessoa. Por onde começar?',
body: R`
## Hardening: tirar o que sobra

Sistemas vêm prontos para **funcionar**, não para resistir. **Hardening** é ajustar isso:

1. **Remover** o que não se usa: serviços, papéis, contas, programas.
2. **Trocar** senhas de fábrica, sempre, antes de ligar na rede.
3. **Fechar** portas e protocolos antigos: SMBv1, TLS 1.0 e 1.1, Telnet, SNMP v1 e v2c, LLMNR.
4. **Restringir** a administração à rede de gerência.
5. **Registrar** e enviar logs para fora.
6. **Padronizar** com uma linha de base e verificar desvios.

Não invente do zero. Use os **CIS Benchmarks** e os **Security Baselines** da Microsoft, que vêm como GPOs prontas. Teste em um grupo pequeno antes.

~~~
Get-SmbServerConfiguration | Select-Object EnableSMB1Protocol
Set-SmbServerConfiguration -EnableSMB1Protocol $false
Get-LocalGroupMember Administradores
Get-NetTCPConnection -State Listen | Sort-Object LocalPort
~~~

## Ler uma vulnerabilidade

- **CVE**: o número único da falha, como CVE-2017-0144, usada pelo WannaCry.
- **CVSS**: gravidade de 0 a 10. Crítica a partir de 9,0.
- **EPSS**: probabilidade de ser explorada nos próximos 30 dias.
- **KEV**: catálogo da CISA com falhas **já exploradas de verdade**.
- **Zero-day**: explorada antes de haver correção.

> Pegadinha: CVSS mede **gravidade**, não **risco**. Uma falha 9,8 em um servidor de teste desligado pesa menos que uma 7,5 no firewall exposto que está no KEV.

## A ordem para os 1.284

1. **Está no KEV e exposta à internet?** Hoje.
2. Exposta à internet, com exploração provável? Esta semana.
3. Em ativo crítico interno (DC, backup, hipervisor)? Em seguida.
4. O resto entra no ciclo mensal.

Agrupe por **causa**: muitas vezes 400 itens somem com uma única atualização ou removendo um programa abandonado. Quando não há correção, aplique um **controle compensatório** (isolar, bloquear a porta, desativar a função) e registre o risco.

## Ciclo de atualização

- A Microsoft publica na **segunda terça-feira do mês** (Patch Tuesday).
- Ondas: laboratório e TI, depois 10%, depois todos.
- Não esqueça o que o Windows Update não cobre: **firewall, switches, hipervisor, storage, firmware, navegadores e aplicativos de terceiros**.
- Produto **fora de suporte** não recebe correção. Substitua ou isole.

## Proteção nas máquinas

| | O que faz |
| **Antivírus** | Reconhece arquivos maliciosos |
| **EDR** | Observa comportamento, permite investigar e **isolar** a máquina |
| **XDR** | Correlaciona máquinas, e-mail, identidade e nuvem |
| **MDR** | Um time externo olha por você, 24 horas |

EDR sem ninguém lendo os alertas é um alarme em casa vazia. Para equipe pequena, MDR costuma ser a escolha honesta.

Some a isso: **BitLocker** nos notebooks com a chave guardada no AD ou no Entra ID, bloqueio de macros vindas da internet, controle de aplicativos onde for viável e usuários **sem** administrador local.

## Varredura e teste de invasão

**Varredura de vulnerabilidades** é automática, ampla e frequente: Nessus, OpenVAS/Greenbone, Defender. Faça-a **autenticada**, para enxergar por dentro. **Pentest** é feito por pessoas, com escopo e **autorização por escrito**, e mostra até onde um atacante chegaria.

O **Nmap** é a ferramenta básica para inventariar a própria rede:

~~~
nmap -sn 192.168.56.0/24          quem está vivo
nmap -sV -p 1-1024 192.168.56.10  serviços e versões
~~~

> Cuidado: Varra apenas redes suas ou com autorização formal. Mesmo autorizado, avise antes: uma varredura agressiva pode travar equipamentos antigos e vai disparar alertas.

> Na prática: Rode o Nmap contra as VMs do seu laboratório. Compare as portas abertas com o que você esperava. Cada porta inesperada é um serviço para entender, justificar ou desligar.
`,
fey: ['Por que corrigir as vulnerabilidades na ordem do CVSS, da maior para a menor, não é a melhor estratégia?', 'O CVSS mede a gravidade técnica, sem considerar o meu ambiente. O risco depende também de o ativo estar exposto, de a falha estar sendo explorada e da importância do sistema. Por isso começo pelas que estão no catálogo KEV em equipamentos voltados à internet, depois ativos críticos, e uso o CVSS como um dos critérios. Agrupar por causa também elimina muitas de uma vez.'],
quiz: [
['Qual destas falhas corrigir primeiro?', 'CVSS 7,5 no firewall exposto, listada no KEV', 'CVSS 9,8 em VM de teste sem rede', 'CVSS 8,1 em impressora isolada', 'CVSS 9,1 em software que será removido amanhã de um PC desligado', 'Exposição e exploração real pesam mais que a nota sozinha.'],
['O que é o catálogo KEV?', 'Lista de vulnerabilidades com exploração confirmada', 'Lista de antivírus aprovados pelo governo', 'Banco de senhas vazadas', 'Tabela de portas padrão', 'É mantido pela CISA e serve como fila de prioridade.'],
['Não há correção para uma falha em um equipamento essencial. O que fazer?', 'Aplicar controle compensatório, como isolar, e registrar o risco', 'Aguardar a correção, já que o fabricante conhece a falha', 'Desligar toda a rede', 'Trocar a senha dos usuários', 'Reduza a exposição e deixe a decisão documentada.'],
['Qual a principal diferença entre EDR e antivírus tradicional?', 'EDR observa comportamento e permite investigar e isolar', 'EDR só funciona em servidores', 'Antivírus precisa de internet e EDR não', 'EDR substitui o firewall', 'Ataques que usam ferramentas do próprio sistema não têm arquivo malicioso para reconhecer.'],
['O que é preciso antes de um teste de invasão?', 'Autorização por escrito com escopo definido', 'Conhecimento de programação em C', 'Desligar o monitoramento', 'Um IP público fixo', 'Sem autorização é crime, mesmo com boa intenção.'],
['Por que usar CIS Benchmarks em vez de criar uma lista própria?', 'São configurações revisadas por especialistas e reconhecidas em auditoria', 'São obrigatórios por lei no Brasil', 'Eliminam a necessidade de aplicar atualizações nos servidores', 'Funcionam sem testes', 'Você parte de algo maduro e documenta só as exceções.'],
['Servidores e PCs estão atualizados. O que costuma ficar esquecido?', 'Firmware de firewall, switches, hipervisor e storage', 'O papel de parede da empresa', 'O arquivo hosts', 'A tabela ARP e o cache DNS dos computadores', 'São justamente equipamentos de alto valor e muitas vezes expostos.']],
cards: [['CVE, CVSS, EPSS e KEV', 'CVE: identificador. CVSS: gravidade. EPSS: probabilidade. KEV: já explorada.'], ['O que é hardening?', 'Reduzir a superfície de ataque removendo e restringindo o que não é necessário.'], ['Quando é o Patch Tuesday?', 'Segunda terça-feira de cada mês.'], ['Controle compensatório', 'Medida alternativa quando não é possível corrigir, como isolar o ativo.'], ['Varredura x pentest', 'Varredura: automática e ampla. Pentest: humano, com escopo e autorização.'], ['EDR, XDR e MDR', 'EDR: máquinas. XDR: várias fontes. MDR: serviço com pessoas vigiando.']] });

M({ id: 'm28', n: 28, lv: 4, min: 180, t: 'Detectar e responder', sub: 'Ler logs, reconhecer o ataque e agir na ordem certa.',
cena: 'São 2h16 da manhã. Uma conta de administrador entrou por RDP em um servidor, vinda da VLAN de vendas. O que você faz nos primeiros quinze minutos?',
body: R`
## Sem log não há história

Centralize, sincronize a hora e guarde por tempo suficiente. Muitas invasões são descobertas **semanas depois**. Fontes que mais rendem, nesta ordem: controladores de domínio, VPN e firewall, EDR, e-mail e identidade na nuvem, DNS, servidores.

Um **SIEM** reúne e correlaciona tudo: Microsoft Sentinel, Splunk, Elastic, **Wazuh** (aberto, ótimo para laboratório). **SOAR** automatiza respostas. **SOC** é a equipe que opera isso, em níveis: N1 faz triagem, N2 investiga, N3 caça ameaças e cria detecções.

## Eventos do Windows que valem ouro

| ID | Significa | Preste atenção quando |
| 4624 | Logon com sucesso | Tipo 10 (RDP) fora do padrão |
| 4625 | Falha de logon | Muitas em pouco tempo |
| 4672 | Logon com privilégios especiais | Conta inesperada |
| 4720 | Conta criada | Fora do processo |
| 4728 e 4732 | Incluído em grupo global ou local | Grupos de administração |
| 4740 | Conta bloqueada | Em série |
| 4768 e 4769 | Tíquetes Kerberos | Volume anormal para uma conta |
| 7045 | Serviço instalado (log Sistema) | Nome estranho, caminho temporário |
| 1102 | Log de segurança limpo | **Sempre** |

Tipos de logon: 2 local, 3 pela rede, 5 serviço, 10 RDP.

~~~
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625; StartTime=(Get-Date).AddHours(-24)} |
  Select-Object TimeCreated, @{n='Conta';e={$_.Properties[5].Value}}, @{n='IP';e={$_.Properties[19].Value}} |
  Group-Object IP | Sort-Object Count -Descending
~~~

Agora leia três casos. Ataque ou ruído?

{{lab:logs}}

## Bons alertas

- **Falso positivo**: alarme sem ataque. Demais, e a equipe ignora.
- **Falso negativo**: ataque sem alarme. O pior.
- **IoC** (indicador de comprometimento): IP, hash, domínio. Fácil de trocar pelo atacante.
- **Comportamento** (TTP): "conta criada e posta em Administradores em 2 minutos". Difícil de trocar. Prefira detectar isto.

## Resposta a incidentes em seis fases

1. **Preparar**: plano, contatos, ferramentas, backup testado.
2. **Identificar**: é incidente mesmo? Qual o alcance?
3. **Conter**: impedir que se espalhe.
4. **Erradicar**: remover o invasor e a causa.
5. **Recuperar**: voltar com segurança e vigilância reforçada.
6. **Aprender**: o que muda para não se repetir.

> Cuidado: Os dois erros mais comuns são **desligar a máquina** (perde-se a memória, com evidências e às vezes a chave da cifra) e **apagar a conta invasora antes de saber o alcance** (o invasor percebe e usa outra porta).

## Os primeiros quinze minutos das 2h16

1. **Isole da rede** o servidor e o PC de origem, pelo EDR ou movendo a porta para uma VLAN de quarentena. **Não desligue.**
2. **Desative** a conta usada e **revogue as sessões**. Trocar só a senha não encerra sessões abertas.
3. **Proteja o backup**: confirme que o repositório está intacto e isolado.
4. **Avise** quem o plano manda avisar, por um canal que o invasor não lê. Não use o e-mail possivelmente comprometido.
5. **Anote tudo com horário**: o que viu, o que fez.
6. **Preserve**: exporte logs, tire imagem do disco e da memória, com hash. É a **cadeia de custódia**.

Depois investigue o alcance: onde mais essa conta entrou? Que outras máquinas falaram com aquele IP? Que contas e tarefas nasceram nos últimos dias?

## Se for ransomware

Isolar segmentos inteiros, não reiniciar, identificar a variante, verificar backups **antes** de qualquer restauração e reconstruir a partir de uma base limpa, começando pela identidade (AD). Pagar não garante a volta e financia o próximo ataque. A decisão é da direção, com jurídico, seguro e autoridades. Se houve dado pessoal, valem os prazos da ANPD.

## Treine antes

Uma vez por semestre, uma hora na sala de reunião: "é sexta, 18h, o ERP mostra um pedido de resgate, quem faz o quê?". Esse **exercício de mesa** revela que o plano estava salvo no servidor cifrado. Imprima o plano.

> Na prática: Instale o **Wazuh** em uma VM do laboratório, erre a senha dez vezes no DC e encontre o alerta. Depois escreva um relatório de uma página com a linha do tempo. É exatamente o trabalho de um analista N1.
`,
fey: ['Um servidor mostra sinais claros de invasão. Um colega vai desligá-lo da tomada. O que você faz em vez disso e por quê?', 'Peço para isolar da rede e manter ligado. O isolamento impede que o invasor continue ou se espalhe. Desligar apagaria a memória, onde estão processos, conexões e às vezes chaves que ajudam a entender ou recuperar. Em seguida desativo a conta usada, revogo sessões, confirmo que o backup está protegido, registro horários e só então investigo o alcance antes de limpar.'],
quiz: [
['Qual evento do Windows sempre merece investigação, por indicar tentativa de apagar rastros?', '1102', '4624', '4634', '4769', '1102 registra a limpeza do log de segurança.'],
['Qual a primeira ação ao confirmar invasão em um servidor?', 'Isolar da rede, mantendo-o ligado', 'Desligar da tomada', 'Formatar imediatamente', 'Rodar o antivírus e aguardar', 'Contém o dano sem destruir a evidência volátil.'],
['A senha de uma conta comprometida foi trocada, mas o invasor continua acessando o e-mail. O que faltou?', 'Revogar as sessões e tokens ativos', 'Trocar o cabo de rede', 'Reiniciar o servidor DNS', 'Aumentar o tamanho da senha', 'Um token já emitido segue válido até expirar ou ser revogado.'],
['4625 em massa, depois 4624 tipo 10 e 4720. Qual a leitura?', 'Força bruta com sucesso por RDP e criação de conta', 'Atualização automática do Windows', 'Usuário esqueceu a senha', 'Renovação de concessão DHCP', 'Falhas, sucesso remoto e persistência, nessa ordem.'],
['Por que detectar comportamento é melhor do que listar IPs maliciosos?', 'O atacante troca de IP facilmente, mas não de método', 'IPs são sigilosos pela LGPD', 'Listas de IP não funcionam em IPv6', 'Comportamento não gera falso positivo', 'Indicadores simples expiram em horas. Técnicas mudam devagar.'],
['Qual a ordem das fases de resposta?', 'Preparar, identificar, conter, erradicar, recuperar, aprender', 'Identificar, recuperar, conter, erradicar, preparar, aprender', 'Conter, preparar, identificar, aprender, recuperar, erradicar', 'Preparar, erradicar, identificar, conter, aprender, recuperar', 'Erradicar antes de conter avisa o invasor. Recuperar antes de erradicar traz o problema de volta.'],
['Um alerta não disparou durante um ataque real. Isso é um:', 'Falso negativo', 'Falso positivo', 'Verdadeiro positivo', 'Indicador de comprometimento', 'Houve ataque e não houve alarme.']],
cards: [['Eventos 4624, 4625 e 1102', 'Logon com sucesso, falha de logon e log de segurança limpo.'], ['Eventos 4720 e 4732', 'Conta criada e inclusão em grupo local.'], ['Tipo de logon 10 e 3', '10: RDP. 3: pela rede.'], ['As seis fases da resposta', 'Preparar, identificar, conter, erradicar, recuperar, aprender.'], ['Por que não desligar a máquina invadida?', 'Perde-se a memória, com evidências. Isole da rede.'], ['SIEM, SOAR e SOC', 'SIEM: reúne e correlaciona logs. SOAR: automatiza resposta. SOC: a equipe.'], ['Falso positivo x falso negativo', 'Positivo: alarme sem ataque. Negativo: ataque sem alarme.']] });

M({ id: 'm29', n: 29, lv: 4, min: 180, t: 'Redes e segurança na nuvem', sub: 'Tudo o que você aprendeu, agora no Azure.',
cena: 'O ERP vai para o Azure. O fornecedor criou a máquina virtual com IP público e a porta 3389 aberta "só para testar". Isso foi há três semanas.',
body: R`
## Nuvem é o computador de outra pessoa, com responsabilidade sua

| | IaaS (VM) | PaaS (banco, app) | SaaS (Microsoft 365) |
| Você cuida de | Sistema, atualizações, rede, dados | Dados, acessos, configuração | Dados, acessos, configuração |
| Provedor cuida de | Hardware, hipervisor, prédio | Isso e o sistema | Isso e a aplicação |

Isso é o **modelo de responsabilidade compartilhada**. Repare no que nunca sai de você: **dados, identidades e configuração**. A maioria dos incidentes em nuvem vem de configuração errada, não de falha do provedor.

## As peças de rede e o que você já conhece

| No escritório | No Azure |
| Rede com VLANs | **Virtual Network (VNet)** com sub-redes |
| ACL na interface | **Network Security Group (NSG)** |
| Firewall de borda | **Azure Firewall** ou um NVA |
| Tabela de rotas | **Route table** (UDR) |
| VPN site a site | **VPN Gateway** |
| Link dedicado | **ExpressRoute** |
| Roteador entre VNets | **Peering** |
| Balanceador | **Load Balancer** (camada 4), **Application Gateway** (camada 7, com WAF) |

A AWS usa outros nomes para as mesmas ideias: VPC, Security Group, Transit Gateway, Direct Connect.

## Particularidades que pegam

- O Azure reserva **5 endereços** por sub-rede, não 2. Um /29 (8 endereços) entrega **3** utilizáveis.
- **Não há broadcast** nem camada 2 tradicional. Nada de ARP spoofing, e nada de VRRP clássico.
- Sub-redes da mesma VNet **se enxergam por padrão**. Você precisa restringir.
- **Peering não é transitivo**: se A liga com B e B com C, A não alcança C. A solução usual é a topologia **hub-spoke**, com firewall no centro.
- Os endereços da VNet não podem se sobrepor aos do escritório. O plano de IP, outra vez.

## NSG: o firewall de cada sub-rede

Regras com **prioridade**: o **menor número é lido primeiro**. É stateful. Por padrão, permite tráfego dentro da VNet, nega entrada da internet e permite saída.

| Prioridade | Nome | Origem | Destino | Porta | Ação |
| 100 | web-in | Internet | snet-web | 443 | Permitir |
| 110 | web-sql | snet-web | snet-dados | 1433 | Permitir |
| 4000 | nega-vnet | VirtualNetwork | snet-dados | * | Negar |

Você já sabe ler isso: é o simulador de firewall com outro visual.

## Consertar a porta 3389 aberta

1. **Agora**: remova a regra que permite RDP da internet e retire o IP público.
2. Procure sinais de invasão: 4625 e 4624 tipo 10, contas novas. Três semanas é muito tempo.
3. Acesso administrativo por **Azure Bastion**, VPN ou acesso **just-in-time**.
4. **Azure Policy** que impeça criar IP público em VM, para não se repetir.

> Pegadinha: Na nuvem, um erro de configuração fica exposto ao mundo em minutos. Varreduras automáticas encontram portas novas quase na hora.

## Serviços sem IP público

Bancos e armazenamentos em nuvem nascem com endereço público. **Private Endpoint** coloca o serviço dentro da sua VNet com IP privado. Exige cuidado com DNS: o nome precisa passar a resolver para o IP privado. Quando "o banco não conecta depois do private endpoint", é DNS.

## Identidade é o novo perímetro

- **RBAC**: papel, em um escopo, para um grupo. Leitor para quem consulta, Colaborador só onde precisa, **Proprietário** para quase ninguém.
- **Acesso condicional** e MFA para todos os administradores.
- **PIM**: papel privilegiado ativado por algumas horas, com justificativa.
- **Managed Identity**: a aplicação se autentica sem senha guardada em arquivo.
- **Key Vault** para segredos e certificados.

## Governança e custo

- Hierarquia: grupos de gerenciamento, assinaturas, grupos de recursos, recursos.
- **Tags** de dono e centro de custo.
- **Orçamento com alerta** antes de criar o primeiro recurso. VM parada pelo sistema operacional continua sendo cobrada: ela precisa ser **desalocada**.
- **Defender for Cloud** aponta configurações inseguras.

## Híbrido: o mais comum no Brasil

AD local sincronizado com o Entra ID, arquivos ainda no escritório, e-mail na nuvem, ERP migrando. Tudo o que você estudou se junta: plano de IP sem sobreposição, VPN ou ExpressRoute, DNS resolvendo dos dois lados, identidade única e regras coerentes.

~~~
New-AzVirtualNetwork -Name vnet-xyz -ResourceGroupName rg-rede -Location brazilsouth -AddressPrefix 10.50.0.0/16
~~~

> Cuidado: Para praticar, crie uma conta gratuita do Azure, configure o alerta de orçamento **antes** de tudo e apague o grupo de recursos ao terminar cada estudo. Leia as condições atuais da oferta gratuita no site da Microsoft, pois elas mudam.
`,
fey: ['O que muda e o que continua igual quando a rede vai para a nuvem?', 'Continuam iguais os fundamentos: sub-redes, rotas, DNS, portas, regras de firewall, VPN e menor privilégio. Muda quem cuida do hardware, o fato de não haver camada 2 tradicional nem broadcast, e a velocidade com que tudo é criado, e exposto. Dados, identidades e configuração seguem sob a nossa responsabilidade, então controle de acesso e revisão de configuração ganham ainda mais peso.'],
quiz: [
['Quem é responsável por atualizar o Windows dentro de uma VM no Azure (IaaS)?', 'O cliente', 'A Microsoft, sempre', 'O fabricante do hardware', 'Ninguém, a VM se atualiza ao ser recriada', 'Em IaaS o provedor cuida até o hipervisor. O sistema é seu.'],
['Quantos IPs utilizáveis tem uma sub-rede /28 no Azure?', '11', '14', '16', '13', 'São 16 endereços e o Azure reserva 5.'],
['Em um NSG, qual regra é avaliada primeiro?', 'A de menor número de prioridade', 'A de maior número de prioridade', 'A criada por último', 'A de negação', '100 é lida antes de 200. A primeira que casar decide.'],
['A VNet A tem peering com a B, e a B com a C. A alcança C?', 'Não, peering não é transitivo', 'Sim, automaticamente', 'Sim, se estiverem na mesma região', 'Não, porque VNets nunca se comunicam', 'É preciso peering direto ou um hub com roteamento.'],
['Depois de criar um private endpoint, a aplicação não conecta ao banco. O primeiro suspeito é:', 'O nome ainda resolve para o IP público', 'O certificado expirou', 'O banco foi apagado', 'A VM está sem memória', 'A zona DNS privada precisa apontar para o novo endereço.'],
['Qual a forma mais segura de administrar uma VM no Azure?', 'Bastion ou VPN, sem IP público na VM', 'RDP aberto com porta trocada', 'RDP aberto com senha longa', 'IP público com NSG liberando a internet', 'Sem exposição não há o que varrer.'],
['Como evitar que uma aplicação guarde a senha do banco em arquivo?', 'Usar Managed Identity', 'Escrever a senha ao contrário', 'Guardar no código-fonte privado', 'Enviar a senha por e-mail', 'A plataforma fornece a identidade e renova as credenciais sozinha.']],
cards: [['O que nunca sai da responsabilidade do cliente na nuvem?', 'Dados, identidades e configuração.'], ['VNet e NSG', 'VNet: rede virtual. NSG: regras de tráfego com prioridade.'], ['Quantos IPs o Azure reserva por sub-rede?', '5.'], ['Peering é transitivo?', 'Não. Use hub-spoke com roteamento no centro.'], ['Private Endpoint', 'Dá a um serviço PaaS um IP privado na sua VNet. Exige ajuste de DNS.'], ['VM desligada x desalocada', 'Desligada pelo sistema continua cobrando computação. Desalocada não.'], ['Azure Bastion', 'Acesso RDP e SSH pelo portal, sem IP público na VM.']] });

M({ id: 'm30', n: 30, lv: 4, min: 240, t: 'Projeto final e carreira', sub: 'Juntar tudo, provar que sabe e dar o próximo passo.',
cena: 'A Empresa XYZ comprou uma concorrente. São três unidades, 180 pessoas, sistemas na nuvem e uma auditoria em 90 dias. O projeto é seu.',
body: R`
## O projeto

Entregue um documento de 6 a 10 páginas. Não existe resposta única. Existe resposta **justificada**.

**Cenário**: matriz em Uberlândia (100 pessoas), filial em Goiânia (50) e filial em Uberaba (30). Setores: Administrativo, Vendas, Financeiro, TI. Há servidores na matriz, câmeras e Wi-Fi de visitantes nas três, 25 pessoas em trabalho remoto, e-mail no Microsoft 365 e ERP migrando para o Azure.

**O que entregar:**

1. Plano de endereços com VLAN por setor em cada unidade, sem sobreposição com o Azure.
2. Diagrama lógico e físico.
3. Política de roteamento entre unidades e saída para a internet, com redundância.
4. Matriz de segmentação: quem fala com quem, em qual porta.
5. Desenho do Active Directory: OUs, grupos, cinco GPOs essenciais, onde ficam os DCs.
6. Acesso remoto e Wi-Fi.
7. Backup com RPO e RTO por sistema.
8. Monitoramento e os dez alertas que importam.
9. Plano de resposta para ransomware em uma página.
10. Cronograma, riscos e custo aproximado em três fases.

**Como se avaliar**: para cada escolha há um "porquê"? Se eu perder qualquer equipamento, quem para? Um visitante alcança algo? Outra pessoa implantaria só com o documento?

> Na prática: Faça uma primeira versão sozinho. Depois peça a revisão de alguém experiente, ou use o campo de dúvidas abaixo descrevendo uma decisão por vez. Defender suas escolhas é treino de entrevista.

## As áreas e o que cada uma faz

| Área | O dia a dia | O que pesa |
| **Analista de redes** | Switches, roteadores, Wi-Fi, links | Módulos 13 a 17, CCNA |
| **Analista de infraestrutura** | Servidores, AD, virtualização, backup | Módulos 18 a 21, Microsoft |
| **Cloud / administrador Azure** | Ambientes em nuvem, automação | Módulos 20 e 29, AZ-104 |
| **Analista de SOC (azul)** | Alertas, investigação, resposta | Módulos 22 a 28, Security+ |
| **Segurança de infraestrutura** | Firewall, identidade, hardening | Tudo, com prática |

Quem vem do **suporte** tem vantagem real: sabe falar com usuário, escrever chamado e priorizar sob pressão. Muita gente técnica não sabe. O caminho comum é suporte, infraestrutura, e então segurança: é difícil proteger o que nunca se operou.

## Certificações: o quadro no fim de 2026

| Certificação | Para quê | Atenção |
| **CCNA 200-301** | Base sólida em redes, muito reconhecida | A versão 1.1 vai até **2 de fevereiro de 2027**. A **2.0** começa no dia 3 |
| **CompTIA Network+** (N10-009) | Redes sem foco em fabricante | Mais leve que o CCNA |
| **CompTIA Security+** | Porta de entrada em segurança | A **SY0-801** saiu em novembro de 2026, em inglês. A SY0-701 em português segue até agosto de 2027 |
| **AZ-900** | Fundamentos de Azure | Rápida, boa para começar |
| **AZ-104** | Administrador do Azure | Exige prática |
| **AZ-802** | Windows Server | Substituiu AZ-800 e AZ-801, aposentadas em setembro de 2026 |
| **SC-500** | Segurança de nuvem e IA | Substituiu a AZ-500, aposentada em agosto de 2026 |

Exames mudam. Antes de comprar material ou agendar, confirme a versão na página oficial de [Cisco](https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf), [CompTIA](https://www.comptia.org/en/certifications/security/v8/) ou [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/retired-certification-exams).

Uma sequência coerente com este curso: **CCNA 2.0** para a base, depois **AZ-104 ou AZ-802** conforme a vaga, depois **Security+ ou SC-500**. Quem começa agora deve estudar pelo conteúdo da 2.0. Não acumule provas: uma certificação com laboratório vale mais que três decoradas.

## Portfólio: a prova de que você faz

- Documentação do seu laboratório: diagrama, plano de IP, decisões.
- Três ou quatro **scripts** no GitHub, com explicação.
- Dois **relatórios de diagnóstico** no formato do módulo 12, a partir dos chamados daqui.
- Um **relatório de incidente** do módulo 28.
- O projeto final.

Nunca publique dados do empregador ou de clientes, senhas, IPs públicos ou capturas reais.

## Currículo e entrevista

Troque tarefa por resultado, **só com números verdadeiros**: em vez de "atendimento de chamados", algo como "diagnóstico de rede e sistemas para N clientes, com roteiro próprio que reduziu chamados repetidos em X%".

Perguntas que caem sempre. Você já sabe responder a todas:

1. O que acontece quando digito um endereço no navegador? (módulos 2, 7, 8 e 10)
2. Diferença entre TCP e UDP? (7)
3. Um usuário está com 169.254. O que faz? (9)
4. Divida um /24 em quatro redes. (6)
5. Dois PCs em VLANs diferentes não se falam. Por quê? (13)
6. A GPO não aplicou. Como investiga? (18)
7. Conte um problema difícil que resolveu. (use sintoma, hipótese, teste, solução)
8. O que faria ao suspeitar de ransomware? (28)

E quando não souber: "Não sei, mas começaria verificando isto, por este motivo". É uma resposta excelente.

## Continue aprendendo

Uma hora por dia vence dez horas no domingo. Leia um relatório de incidente por semana, mantenha o laboratório vivo e ensine alguém. E refaça a prova final daqui a três meses: a revisão espaçada só funciona se você voltar.
`,
fey: ['Responda em voz alta e depois escreva: o que acontece, do começo ao fim, quando você digita um endereço no navegador e aperta Enter?', 'O sistema procura o nome no cache e no hosts e pergunta ao DNS, que devolve o IP. O PC vê que o destino está em outra rede e usa ARP para achar o MAC do gateway. Abre a conexão TCP na 443 com SYN, SYN-ACK e ACK, negocia o TLS e valida o certificado. Envia o pedido HTTP. No caminho, o roteador faz NAT, cada salto refaz o quadro e baixa o TTL. O servidor responde com código e conteúdo, e o navegador monta a página, buscando os demais arquivos do mesmo jeito.'],
quiz: [
['Você planeja 180 pessoas em três unidades com VPN entre elas. Qual erro inviabiliza o projeto logo no início?', 'Usar a mesma rede 192.168.1.0/24 nas três unidades', 'Usar VLANs com números iguais nas três', 'Usar switches de marcas diferentes', 'Ter um DC em cada unidade', 'Redes sobrepostas não se roteiam. Números de VLAN podem se repetir, porque são locais.'],
['Uma filial de 30 pessoas depende só do DC da matriz, por VPN. A VPN cai. Qual o efeito?', 'Falhas de DNS e de novos logins na filial', 'Nenhum, pois a filial tem internet', 'Os PCs perdem o endereço MAC', 'O e-mail na nuvem é apagado', 'Sem DNS interno e sem DC, a filial sofre. Um DC local (ou somente leitura) reduz a dependência.'],
['Qual regra a matriz de segmentação deve ter para a rede de câmeras?', 'Falar só com o gravador, sem internet e sem outras VLANs', 'Acesso livre à VLAN de TI', 'Acesso à internet para atualização automática sem controle', 'Mesma VLAN dos servidores', 'Dispositivos pouco atualizados ficam isolados ao máximo.'],
['Em fevereiro de 2027 você ainda está na metade dos estudos para o CCNA. Qual conteúdo seguir?', 'O da versão 2.0', 'O da versão 1.1', 'Tanto faz, as versões coexistem', 'O do CCNP', 'A 1.1 deixa de ser aplicada em 2 de fevereiro de 2027, sem período de convivência.'],
['Qual item NÃO deve ir para um portfólio público?', 'Captura de rede real de um cliente', 'Diagrama do seu laboratório', 'Script com explicação', 'Relatório de um chamado simulado', 'Dados de clientes são confidenciais e podem conter informação pessoal.'],
['O ERP aceita perder 1 hora de dados e deve voltar em 4 horas. Qual par está correto?', 'RPO de 1 hora e RTO de 4 horas', 'RPO de 4 horas e RTO de 1 hora', 'SLA de 1 hora e MTU de 4 horas', 'RTO de 1 hora e RPO de 1 hora', 'RPO é dado perdido. RTO é tempo de retorno.'],
['Na entrevista, você não sabe a resposta. O que é melhor dizer?', 'Admitir e descrever como investigaria', 'Inventar algo plausível', 'Mudar de assunto', 'Dizer que isso não é usado na prática', 'Quem contrata avalia raciocínio e honestidade tanto quanto memória.']],
cards: [['Quando muda o CCNA para a versão 2.0?', '3 de fevereiro de 2027. A 1.1 vai até o dia 2.'], ['O que substituiu AZ-800 e AZ-801?', 'AZ-802, de administração de Windows Server.'], ['O que substituiu a AZ-500?', 'SC-500, de segurança de nuvem e IA.'], ['Estrutura para contar um problema em entrevista', 'Sintoma, hipótese, teste, solução e prevenção.'], ['Do navegador à página, em ordem', 'DNS, ARP do gateway, TCP, TLS, HTTP.']] });
