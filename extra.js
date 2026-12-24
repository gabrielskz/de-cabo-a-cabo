// Chamados, laboratório real e tabelas de consulta.
const TICKETS = [
  { id: 'apipa', n: 1, t: 'Notebook novo sem rede', quem: 'Marina, Administrativo', txt: 'Liguei o notebook novo no cabo e nada abre. O da mesa ao lado funciona normal.', pc: { ip: '169.254.83.12', mk: 16, gw: '', dns: '', dhcp: '192.168.10.10' }, sug: ['ipconfig /all', 'ipconfig /renew', 'ping 192.168.10.1'],
    op: ['O notebook não recebe resposta do servidor DHCP', 'O servidor DNS está fora do ar', 'A internet da operadora caiu', 'O site acessado está bloqueado no firewall'], dica: 'Olhe o endereço IPv4 com ipconfig /all. De onde vem um IP que começa assim?', ex: 'O IP 169.254 é inventado pelo Windows quando o DHCP não responde, e o /renew confirma. Como a mesa ao lado funciona, o servidor está vivo. Próximo passo: cabo, porta do switch e **VLAN daquela porta**.' },
  { id: 'dns', n: 2, t: '"A internet caiu"', quem: 'João, Vendas', txt: 'Nenhum site abre desde que voltei de férias. O WhatsApp do celular funciona. Já reiniciei três vezes.', pc: { dns: '192.168.0.1', dhcp: '' },
    op: ['DNS fixado manualmente em um endereço que não existe na rede', 'Link da operadora fora do ar', 'Gateway padrão ausente', 'Placa de rede com defeito'], dica: 'Compare o ping por número (8.8.8.8) com o ping por nome. Depois veja quem é o servidor DNS configurado.', ex: 'O ping em 8.8.8.8 responde, então há rota. O nslookup esgota o tempo, e o /all mostra DNS 192.168.0.1 com DHCP desabilitado: configuração manual, provavelmente da rede de casa. Volte a placa para obter endereço e DNS automaticamente.' },
  { id: 'gw', n: 2, t: 'Pastas funcionam, internet não', quem: 'Carla, Financeiro', txt: 'Consigo abrir a pasta do setor e imprimir, mas nenhum site carrega. Um técnico mexeu na rede ontem.', pc: { gw: '192.168.10.254', dhcp: '', }, sug: ['ipconfig /all', 'ping 192.168.10.254', 'ping 192.168.10.1', 'ping 8.8.8.8', 'arp -a'],
    op: ['Gateway padrão configurado com endereço errado', 'Servidor DNS interno parado', 'Conflito de endereço IP', 'Navegador corrompido'], dica: 'O que é local funciona e o que é externo não. Quem leva o pacote para fora? Teste se ele responde.', ex: 'O gateway .254 não responde, e o .1 sim. A rede local funciona porque não precisa de gateway. A mudança manual de ontem errou o endereço. Corrija para 192.168.10.1 ou, melhor, volte para DHCP.' },
  { id: 'masc', n: 2, t: 'Só alguns servidores abrem', quem: 'Paulo, Compras', txt: 'O ERP e a pasta do setor abrem pelo atalho com IP. A impressora e a internet não funcionam. Muito estranho.', pc: { mk: 28, dhcp: '' }, sug: ['ipconfig /all', 'ping 192.168.10.20', 'ping 192.168.10.30', 'ping 192.168.10.50', 'ping 192.168.10.1', 'route print'],
    op: ['Máscara de sub-rede errada: /28 em vez de /24', 'Impressora desligada e link fora do ar', 'Senha do usuário expirada', 'Cabo com um par rompido'], dica: 'Veja a máscara com ipconfig /all e calcule de que IP até que IP este computador acha que é "local". O gateway está dentro?', ex: 'Com 255.255.255.240, este PC só considera local a faixa .16 a .31. O ERP (.20) e os arquivos (.30) estão dentro. A impressora (.50), o DNS (.10) e até o gateway (.1) ficaram de fora, então ele não tem como sair. A máscara correta é 255.255.255.0, e a configuração manual foi a causa.' },
  { id: 'porta', n: 2, t: 'ERP não conecta ao banco', quem: 'Fornecedor do ERP', txt: 'O cliente não conecta no SQL do servidor srv-erp, porta 1433. O servidor está ligado, a gente consegue pingar.', pc: { blq: ['192.168.10.20:1433'] }, sug: ['ping srv-erp', 'tnc srv-erp -Port 1433', 'tnc srv-erp -Port 443', 'nslookup srv-erp'],
    op: ['A porta 1433 está bloqueada ou sem serviço escutando no servidor', 'O nome srv-erp não é resolvido pelo DNS', 'O servidor está desligado', 'O PC está sem gateway'], dica: 'O ping não testa porta. Use tnc srv-erp -Port 1433 e compare com a 443.', ex: 'O nome resolve, o ping responde e a 443 abre. Só a 1433 falha. As camadas 1 a 3 estão provadas. No servidor, confira se o SQL escuta em TCP ([[netstat -ano]]) e a regra de entrada no firewall do Windows.' },
  { id: 'link', n: 2, t: 'Todo mundo sem internet', quem: 'Recepção, em nome de todos', txt: 'Ninguém acessa site nenhum desde as 14h. O sistema interno e as pastas estão normais.', pc: { wan: false, nomes: { ...{ 'dc01.empresa.local': '192.168.10.10', 'srv-erp.empresa.local': '192.168.10.20', 'srv-arq.empresa.local': '192.168.10.30' }, 'google.com': '142.250.0.100', 'www.exemplo.com.br': '203.0.113.80' } }, sug: ['ipconfig /all', 'ping 192.168.10.1', 'tracert 8.8.8.8', 'ping srv-erp', 'nslookup google.com'],
    op: ['Falha no link da operadora ou na saída do roteador', 'Servidor DHCP parado', 'Servidor DNS interno sem responder', 'Switch principal desligado'], dica: 'Use o tracert para ver até onde o pacote chega. O gateway responde?', ex: 'O gateway responde e, a partir do segundo salto, só há silêncio. O DNS interno ainda responde pelo cache. O defeito está entre o roteador e a operadora. Verifique o modem ou ONU, a luz do link e abra chamado com o número do circuito e o resultado do tracert.' },
  { id: 'rogue', n: 3, t: 'Metade da sala parou', quem: 'Equipe de Vendas', txt: 'Alguns PCs da sala ficaram sem sistema depois do almoço. Outros continuam. Trouxeram um roteador para melhorar o Wi-Fi hoje.', pc: { ip: '192.168.0.104', gw: '192.168.0.1', dns: '192.168.0.1', dhcp: '192.168.0.1', rede: { '192.168.0.1': [53, 80], '8.8.8.8': [53, 443], '142.250.0.100': [80, 443] }, nomes: { 'google.com': '142.250.0.100' }, arp: { '192.168.0.1': '50-C7-BF-22-14-09' } }, sug: ['ipconfig /all', 'ping srv-erp', 'arp -a', 'ping 192.168.10.20'],
    op: ['Um roteador ligado na rede está distribuindo IP por DHCP', 'O escopo do servidor DHCP está cheio', 'O domínio expirou', 'O ERP está em manutenção'], dica: 'Compare a faixa de IP com a da empresa (192.168.10.x). Quem aparece como "Servidor DHCP"?', ex: 'IP, gateway e servidor DHCP são 192.168.0.x, que não é da empresa. O roteador novo está respondendo DHCP. Use o MAC do [[arp -a]] para achar a porta no switch, desconecte o aparelho, renove o IP dos PCs e configure **DHCP snooping** para não se repetir.' },
  { id: 'hora', n: 3, t: 'Senha certa, login recusado', quem: 'Rafael, Logística', txt: 'Digito a senha certa e o domínio recusa. No outro computador a mesma senha entra. Trocaram a bateria da placa-mãe ontem.', pc: {}, x: [[/^w32tm/, 'Indicador de Salto: 3 (não sincronizado)\nFonte: Local CMOS Clock\nDeslocamento em relação à fonte dc01.empresa.local: -1127,4 s'], [/^time|^date/, 'Hora atual: 07:41:12 (o controlador de domínio marca 07:59:59)'], [/^klist/, 'Tíquetes em cache: (0)\nErro 0xc0000133: KRB_AP_ERR_SKEW, diferença de relógio muito grande.']], sug: ['ping dc01', 'nslookup dc01', 'w32tm /query /status', 'klist'],
    op: ['Relógio do PC fora da tolerância do Kerberos', 'Conta do usuário bloqueada', 'DNS apontando para servidor externo', 'Controlador de domínio desligado'], dica: 'A conta funciona em outro PC, a rede está boa. O que uma bateria de placa-mãe mantém? Confira com w32tm.', ex: 'O relógio está quase 19 minutos atrasado e o limite do Kerberos é 5. A bateria nova zerou a hora. Acerte e sincronize com [[w32tm /resync]], confirmando que a fonte passou a ser o DC.' },
  { id: 'dup', n: 3, t: 'Conexão que vai e volta', quem: 'Bianca, Marketing', txt: 'Minha rede cai e volta o dia todo. Apareceu um aviso de endereço repetido no Windows.', pc: { dhcp: '', dup: true, arp: { '192.168.10.21': '08-00-27-9E-10-4B' } }, sug: ['ipconfig /all', 'arp -a', 'ping 192.168.10.1'],
    op: ['Conflito: outro equipamento usa o mesmo IP', 'Sinal de Wi-Fi fraco', 'Servidor DNS lento', 'Concessão DHCP expirada'], dica: 'Procure uma palavra ao lado do endereço IPv4 no ipconfig /all e compare os MACs no arp -a.', ex: 'O /all mostra "Duplicado", e o ARP associa o IP dela a outro MAC. O IP foi fixado à mão (DHCP desabilitado) dentro da faixa que o DHCP distribui. Volte para automático, ou crie uma reserva. O OUI 08-00-27 do outro MAC indica uma máquina virtual do VirtualBox.' },
  { id: 'hosts', n: 4, t: 'O banco abre uma página estranha', quem: 'Financeiro', txt: 'O site do nosso fornecedor www.exemplo.com.br abre diferente e pede a senha duas vezes. No celular abre certo.', pc: { hosts: { 'www.exemplo.com.br': '203.0.113.66' }, rede: { '192.168.10.1': [443], '192.168.10.10': [53, 88, 389, 445], '203.0.113.66': [80, 443], '203.0.113.80': [80, 443], '8.8.8.8': [53, 443] } }, sug: ['ping www.exemplo.com.br', 'nslookup www.exemplo.com.br', 'type hosts', 'ipconfig /flushdns'],
    op: ['O arquivo hosts foi alterado para levar a um servidor falso', 'O DNS da empresa foi invadido', 'O certificado do site venceu', 'O navegador está desatualizado'], dica: 'Compare o IP que o ping usa com o que o nslookup devolve. Se são diferentes, a resposta está no próprio PC.', ex: 'O nslookup traz 203.0.113.80 e o ping vai para 203.0.113.66: o arquivo hosts tem uma linha plantada. Alterar o hosts exige privilégio de administrador, então trate como **incidente**: isole a máquina, avise o Financeiro para trocar senhas a partir de outro equipamento e investigue.' },
  { id: 'mtu', n: 4, t: 'VPN conecta, arquivo não copia', quem: 'Filial de Goiânia', txt: 'A VPN está no ar, o ping para a matriz (10.1.0.8) funciona, mas copiar arquivo ou abrir o ERP trava no meio.', pc: { ip: '10.2.0.15', gw: '10.2.0.1', dns: '10.1.0.8', dhcp: '10.2.0.1', mtu: 1400, rede: { '10.2.0.1': [443], '10.1.0.8': [53, 443, 445], '8.8.8.8': [53, 443] }, nomes: { 'srv-erp.empresa.local': '10.1.0.8' } }, sug: ['ping 10.1.0.8', 'ping -f -l 1472 10.1.0.8', 'ping -f -l 1372 10.1.0.8', 'tnc 10.1.0.8 -Port 445'],
    op: ['MTU: pacotes grandes não cabem no túnel', 'Chave pré-compartilhada errada', 'Rota de volta ausente', 'Porta 445 bloqueada na matriz'], dica: 'Pacote pequeno passa. Teste tamanhos maiores proibindo a fragmentação, com -f e -l.', ex: 'Com 1372 bytes passa e com 1472 não: o MTU útil do túnel é cerca de 1400 (1372 + 28 de cabeçalhos). Pequenos passam, cheios são descartados. Ajuste o **MSS** no firewall para cerca de 1360 e confirme se o ICMP de "fragmentação necessária" não está bloqueado.' }
];

const PRAT_INTRO = R`
Aqui você constrói a **Empresa XYZ** de verdade, em máquinas virtuais. As etapas foram pensadas para um PC com **Windows 11 Pro, 16 GB de RAM e SSD**, usando o Hyper-V, que já vem no sistema.

> Cuidado: Tudo roda em um switch **interno**, isolado da rede da casa. Não troque para externo com DHCP ligado, ou o laboratório vai distribuir IP para os outros aparelhos. O Hyper-V pode reduzir o desempenho ou a compatibilidade de alguns jogos e do VirtualBox. Dá para desativá-lo depois em "Recursos do Windows".

| Máquina | Papel | Memória | Disco | IP |
| DC01 | AD, DNS, DHCP | 2 GB | 60 GB | 192.168.10.10 |
| SRV01 | Arquivos, NPS | 2 GB | 60 GB | 192.168.10.30 |
| CLI01 | Windows 11 | 4 GB | 64 GB | por DHCP |
| FW01 | OPNsense | 2 GB | 20 GB | 192.168.10.1 |
| LNX01 | Ubuntu Server | 2 GB | 30 GB | 192.168.10.40 |

Ligue só o que a etapa pede, no máximo três ou quatro por vez. Os discos são dinâmicos e ocupam apenas o que for usado.
`;
const PRATICA = [
  { id: 'p1', t: '1. Preparar o Hyper-V e o switch isolado', b: R`
Confirme na BIOS que a virtualização está ativa (em AMD o nome é **SVM Mode**). Abra o PowerShell **como administrador**:

~~~
Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
~~~

Reinicie o PC. Depois crie o switch interno do laboratório:

~~~
New-VMSwitch -Name "LAB-XYZ" -SwitchType Internal
Get-NetAdapter -Name "vEthernet (LAB-XYZ)"
New-NetIPAddress -InterfaceAlias "vEthernet (LAB-XYZ)" -IPAddress 192.168.10.254 -PrefixLength 24
~~~

**Confira**: [[Get-VMSwitch]] lista LAB-XYZ como Internal. Se a sua rede de casa também for 192.168.10.x, use 10.77.10.x em todo o laboratório.` },
  { id: 'p2', t: '2. Criar o DC01', b: R`
Baixe a ISO de avaliação do **Windows Server** no Microsoft Evaluation Center (vale 180 dias). Ajuste o caminho da ISO:

~~~
$iso = "D:\ISOs\WindowsServer.iso"
New-VM -Name DC01 -Generation 2 -MemoryStartupBytes 2GB -NewVHDPath "D:\Lab\DC01.vhdx" -NewVHDSizeBytes 60GB -SwitchName "LAB-XYZ"
Set-VMProcessor DC01 -Count 2
Add-VMDvdDrive DC01 -Path $iso
Set-VMFirmware DC01 -FirstBootDevice (Get-VMDvdDrive DC01)
Start-VM DC01; vmconnect localhost DC01
~~~

Instale a edição **Standard com Experiência Desktop**. Dentro da VM:

~~~
Rename-Computer DC01 -Restart
New-NetIPAddress -InterfaceAlias "Ethernet" -IPAddress 192.168.10.10 -PrefixLength 24 -DefaultGateway 192.168.10.1
Set-DnsClientServerAddress -InterfaceAlias "Ethernet" -ServerAddresses 127.0.0.1
~~~

**Confira**: da VM, o ping em 192.168.10.254 pode falhar por causa do firewall do seu Windows. O inverso, do seu PC para a VM, também. É um bom momento para lembrar: ping bloqueado não é rede quebrada. Faça um checkpoint chamado "limpo".` },
  { id: 'p3', t: '3. Promover o domínio empresa.local', b: R`
~~~
Install-WindowsFeature AD-Domain-Services -IncludeManagementTools
Install-ADDSForest -DomainName "empresa.local" -InstallDns
~~~

Anote a senha DSRM. A VM reinicia sozinha.

~~~
Get-ADDomain | Select-Object DNSRoot, PDCEmulator
nslookup -type=srv _ldap._tcp.dc._msdcs.empresa.local
dcdiag /q
~~~

**Confira**: o registro SRV aponta para dc01. O [[dcdiag /q]] só mostra erros. Alguns avisos logo após a instalação são normais e somem em minutos.` },
  { id: 'p4', t: '4. OUs, grupos e usuários por script', b: R`
Crie a estrutura do módulo 18. Depois gere usuários a partir de um CSV, que é como se faz de verdade:

~~~
$base = "DC=empresa,DC=local"
New-ADOrganizationalUnit "XYZ" -Path $base
"Usuarios","Computadores","Servidores","Grupos","Desativados" | ForEach-Object { New-ADOrganizationalUnit $_ -Path "OU=XYZ,$base" }
"GG_ADM","GG_Vendas","GG_TI" | ForEach-Object { New-ADGroup $_ -GroupScope Global -Path "OU=Grupos,OU=XYZ,$base" }

@"
Nome,Login,Grupo
Marina Souza,marina.souza,GG_ADM
Joao Lima,joao.lima,GG_Vendas
Rafael Reis,rafael.reis,GG_TI
"@ | Set-Content C:\usuarios.csv

$senha = Read-Host -AsSecureString "Senha inicial do laboratorio"
Import-Csv C:\usuarios.csv | ForEach-Object {
  New-ADUser -Name $_.Nome -SamAccountName $_.Login -UserPrincipalName ($_.Login + "@empresa.local") -Path "OU=Usuarios,OU=XYZ,$base" -AccountPassword $senha -Enabled $true -ChangePasswordAtLogon $true
  Add-ADGroupMember $_.Grupo -Members $_.Login
}
~~~

**Confira**: [[Get-ADUser -Filter * -SearchBase "OU=XYZ,DC=empresa,DC=local"]] traz os três.` },
  { id: 'p5', t: '5. DHCP e o primeiro cliente no domínio', b: R`
No DC01:

~~~
Install-WindowsFeature DHCP -IncludeManagementTools
Add-DhcpServerInDC -DnsName dc01.empresa.local -IPAddress 192.168.10.10
Add-DhcpServerv4Scope -Name "LAB" -StartRange 192.168.10.100 -EndRange 192.168.10.150 -SubnetMask 255.255.255.0
Set-DhcpServerv4OptionValue -ScopeId 192.168.10.0 -Router 192.168.10.1 -DnsServer 192.168.10.10 -DnsDomain empresa.local
~~~

Crie a VM CLI01 com 4 GB, 64 GB de disco e 2 processadores, usando a ISO de avaliação do **Windows 11 Enterprise**. O Windows 11 exige TPM, então antes de ligar:

~~~
Set-VMKeyProtector CLI01 -NewLocalKeyProtector
Enable-VMTPM CLI01
~~~

Dentro do CLI01:

~~~
ipconfig /all
Add-Computer -DomainName empresa.local -Restart
~~~

**Confira**: entre como empresa\marina.souza. No DC01, [[Get-DhcpServerv4Lease -ScopeId 192.168.10.0]] mostra a concessão.

**Quebre de propósito**: troque o DNS do CLI01 para 8.8.8.8 e tente [[gpupdate /force]]. Leia o erro, corrija e anote.` },
  { id: 'p6', t: '6. Pasta do setor e cinco GPOs', b: R`
Crie o SRV01 (IP .30, DNS .10), coloque no domínio e monte a pasta com o modelo AGDLP:

~~~
New-ADGroup DL_Vendas_Modificar -GroupScope DomainLocal -Path "OU=Grupos,OU=XYZ,DC=empresa,DC=local"
Add-ADGroupMember DL_Vendas_Modificar -Members GG_Vendas
~~~

No SRV01:

~~~
New-Item D:\Dados\Vendas -ItemType Directory
New-SmbShare -Name Vendas -Path D:\Dados\Vendas -FullAccess "EMPRESA\Usuários do Domínio"
icacls D:\Dados\Vendas /inheritance:r /grant "EMPRESA\DL_Vendas_Modificar:(OI)(CI)M" "Administradores:(OI)(CI)F" "SYSTEM:(OI)(CI)F"
~~~

Ajuste a unidade e, em servidor em inglês, os nomes dos grupos (Domain Users, Administrators).

Crie as GPOs em [[gpmc.msc]]: bloqueio de tela em 10 minutos, mapeamento da unidade V:, LLMNR desativado, firewall bloqueando SMB e RDP de entrada nas estações e Windows LAPS.

**Confira**: João abre V: e Marina recebe acesso negado. O [[gpresult /r]] lista as cinco.` },
  { id: 'p7', t: '7. Servidor Linux', b: R`
Instale o **Ubuntu Server LTS** no LNX01 (geração 2, com o modelo de inicialização segura "Microsoft UEFI Certificate Authority"). IP 192.168.10.40, DNS 192.168.10.10. Marque o OpenSSH na instalação.

~~~
ip a
resolvectl status
dig dc01.empresa.local @192.168.10.10 +short
sudo apt update && sudo apt install -y nginx
curl -I http://localhost
sudo ufw allow OpenSSH && sudo ufw allow 80/tcp && sudo ufw enable
~~~

O [[apt]] precisa de internet, que chega na etapa 8. Se preferir adiantar, conecte temporariamente uma segunda placa ao "Default Switch" do Hyper-V.

Do seu PC, configure o login por chave:

~~~
ssh-keygen -t ed25519
type $env:USERPROFILE\.ssh\id_ed25519.pub
~~~

Cole a chave pública em [[~/.ssh/authorized_keys]] no servidor, teste em **outra janela** e só então defina [[PasswordAuthentication no]] em [[/etc/ssh/sshd_config]].

**Confira**: crie o registro A lnx01 no DNS do DC01 e abra http://lnx01.empresa.local no CLI01.` },
  { id: 'p8', t: '8. Firewall de verdade com OPNsense', b: R`
Crie a FW01 com **duas placas**: a WAN no "Default Switch" (que dá internet por NAT) e a LAN no "LAB-XYZ". Desative a inicialização segura da VM.

~~~
New-VM -Name FW01 -Generation 2 -MemoryStartupBytes 2GB -NewVHDPath "D:\Lab\FW01.vhdx" -NewVHDSizeBytes 20GB -SwitchName "Default Switch"
Add-VMNetworkAdapter -VMName FW01 -SwitchName "LAB-XYZ"
Set-VMFirmware FW01 -EnableSecureBoot Off
~~~

Na instalação, defina a LAN como 192.168.10.1/24 e **desligue o DHCP** do OPNsense, porque o DC01 já faz isso. Acesse https://192.168.10.1 pelo CLI01.

1. Troque a senha padrão e atualize o sistema.
2. Apague a regra que libera tudo da LAN e crie regras específicas: DNS só do DC01, HTTPS das estações.
3. Tente sair por SMB (445) e encontre o bloqueio no log.

**Confira**: o CLI01 navega. O [[nslookup google.com 8.8.8.8]] a partir dele **falha**, porque só o DC01 pode consultar fora.` },
  { id: 'p9', t: '9. VLANs e roteadores no Packet Tracer', b: R`
O Hyper-V não ensina switch. Instale o **Cisco Packet Tracer** (gratuito, com conta na Cisco Networking Academy) e monte:

- Matriz: 1 roteador, 2 switches em LACP, 6 PCs em 3 VLANs.
- Filial: 1 roteador, 1 switch, 3 PCs.
- Enlace entre roteadores com OSPF.

Copie as soluções do simulador do curso como ponto de partida. Acrescente DHCP relay, port security e uma ACL que impeça Vendas de alcançar o Financeiro.

**Quebre de propósito**: remova uma VLAN do trunk, troque a máscara de um PC, ponha um cabo a mais entre os switches e observe o STP com [[show spanning-tree]].

**Confira**: qualquer PC alcança a filial, menos o que a ACL proíbe.` },
  { id: 'p10', t: '10. Capturar e entender com Wireshark', b: R`
Instale o Wireshark no CLI01 e capture, uma de cada vez:

1. [[ipconfig /release]] e [[ipconfig /renew]]: ache as quatro mensagens do DORA.
2. [[ipconfig /flushdns]] e abra um site: DNS, depois SYN, depois TLS.
3. Um login no domínio: filtro [[kerberos]].
4. [[tnc 192.168.10.40 -Port 81]]: encontre o RST. Depois a porta bloqueada pelo firewall: encontre o silêncio.

**Confira**: você consegue mostrar na tela a diferença entre porta fechada e porta filtrada.` },
  { id: 'p11', t: '11. Detectar com Wazuh', b: R`
O Wazuh completo pede cerca de 4 GB ou mais. Desligue o SRV01 e a FW01 nesta etapa e, se necessário, conecte o servidor ao "Default Switch" durante a instalação. Siga o guia de instalação rápida em [documentation.wazuh.com](https://documentation.wazuh.com) e instale o agente no DC01.

1. Erre a senha de rafael.reis dez vezes.
2. Crie um usuário e coloque-o em Administradores do Domínio.
3. Encontre os eventos 4625, 4720 e 4728 no painel.

**Entregável**: relatório de uma página com linha do tempo, impacto e recomendação. Vai para o portfólio.` },
  { id: 'p12', t: '12. Destruir e recuperar', b: R`
A etapa que mais ensina. Faça backup do estado do sistema do DC01:

~~~
Install-WindowsFeature Windows-Server-Backup
wbadmin start systemstatebackup -backupTarget:E:
~~~

Depois:

1. Ative a lixeira do AD: [[Enable-ADOptionalFeature "Recycle Bin Feature" -Scope ForestOrConfigurationSet -Target empresa.local]].
2. Apague uma OU inteira com usuários e restaure com [[Get-ADObject -Filter 'isDeleted -eq $true' -IncludeDeletedObjects | Restore-ADObject]].
3. Exporte a VM com [[Export-VM]], apague-a e recupere. **Cronometre**: esse é o seu RTO.

**Confira**: Marina faz login depois de tudo isso. Escreva o runbook do que você fez.` }
];

const PORTAS = [['20 e 21 TCP', 'FTP', 'Transferência de arquivos sem cifra. Evite'], ['22 TCP', 'SSH / SFTP', 'Administração e arquivos com cifra'], ['23 TCP', 'Telnet', 'Terminal sem cifra. Não use'], ['25 TCP', 'SMTP', 'E-mail entre servidores'], ['49 TCP', 'TACACS+', 'Administração de equipamentos'], ['53 UDP/TCP', 'DNS', 'Resolução de nomes'], ['67 e 68 UDP', 'DHCP', 'Endereço automático'], ['69 UDP', 'TFTP', 'Arquivos simples, inicialização pela rede'], ['80 TCP', 'HTTP', 'Web sem cifra'], ['88 TCP/UDP', 'Kerberos', 'Login no domínio'], ['110 / 995 TCP', 'POP3 / POP3S', 'Baixar e-mail'], ['123 UDP', 'NTP', 'Hora'], ['135 TCP', 'RPC', 'Serviços do Windows'], ['143 / 993 TCP', 'IMAP / IMAPS', 'Ler e-mail no servidor'], ['161 e 162 UDP', 'SNMP e trap', 'Monitoramento'], ['179 TCP', 'BGP', 'Rotas entre organizações'], ['389 / 636 TCP', 'LDAP / LDAPS', 'Consulta ao diretório'], ['443 TCP e UDP', 'HTTPS / QUIC', 'Web cifrada'], ['445 TCP', 'SMB', 'Pastas e impressoras do Windows'], ['500 e 4500 UDP', 'IKE / IPsec NAT-T', 'VPN'], ['514 UDP', 'Syslog', 'Registro de eventos'], ['587 / 465 TCP', 'SMTP com envio autenticado', 'Cliente de e-mail enviando'], ['1433 TCP', 'SQL Server', 'Banco de dados'], ['1812 e 1813 UDP', 'RADIUS', 'Autenticação e contabilização'], ['3306 TCP', 'MySQL / MariaDB', 'Banco de dados'], ['3389 TCP/UDP', 'RDP', 'Área de Trabalho Remota'], ['5432 TCP', 'PostgreSQL', 'Banco de dados'], ['5985 / 5986 TCP', 'WinRM', 'PowerShell remoto'], ['9100 TCP', 'Impressão direta', 'Impressoras de rede'], ['51820 UDP', 'WireGuard', 'VPN']];
const COMANDOS = [['[[ipconfig /all]]', '[[ip a]] e [[resolvectl status]]', 'Tenho IP, máscara, gateway e DNS corretos?'], ['[[ping destino]]', '[[ping destino]]', 'O destino responde e em quanto tempo?'], ['[[tracert destino]]', '[[traceroute destino]] ou [[mtr]]', 'Até onde o pacote chega?'], ['[[pathping destino]]', '[[mtr destino]]', 'Em que salto há perda?'], ['[[nslookup nome servidor]]', '[[dig nome @servidor]]', 'O DNS responde o quê?'], ['[[ipconfig /flushdns]]', '[[resolvectl flush-caches]]', 'Limpa o cache de nomes'], ['[[arp -a]]', '[[ip neigh]]', 'Que MAC corresponde a cada vizinho?'], ['[[route print]]', '[[ip route]]', 'Por onde sai cada destino?'], ['[[Test-NetConnection host -Port 443]]', '[[nc -zv host 443]]', 'A porta TCP está acessível?'], ['[[netstat -ano]]', '[[ss -tulpn]]', 'Quem está escutando ou conectado?'], ['[[netsh wlan show interfaces]]', '[[iw dev]] ou [[nmcli dev wifi]]', 'Sinal, canal e velocidade do Wi-Fi'], ['[[Get-NetAdapter]]', '[[ethtool eth0]]', 'Velocidade do link'], ['[[gpresult /r]]', 'não se aplica', 'Quais GPOs foram aplicadas?'], ['[[klist]]', '[[klist]]', 'Quais tíquetes Kerberos eu tenho?'], ['[[w32tm /query /status]]', '[[timedatectl]] ou [[chronyc tracking]]', 'O relógio está sincronizado?'], ['[[Get-WinEvent]]', '[[journalctl]]', 'O que os logs dizem?']];
const EVENTOS = [['4624', 'Logon com sucesso', 'Tipo 10 é RDP, tipo 3 é rede'], ['4625', 'Falha de logon', 'Em massa indica ataque a senhas'], ['4648', 'Logon com credencial explícita', 'Uso de runas ou movimento lateral'], ['4672', 'Privilégios especiais no logon', 'Conta administrativa em uso'], ['4688', 'Processo criado', 'Precisa de auditoria ligada'], ['4698', 'Tarefa agendada criada', 'Persistência'], ['4720', 'Conta criada', 'Compare com o processo de admissão'], ['4726', 'Conta excluída', 'Possível limpeza de rastros'], ['4728 / 4732 / 4756', 'Inclusão em grupo global, local ou universal', 'Vigie grupos administrativos'], ['4740', 'Conta bloqueada', 'Ataque ou senha antiga salva em algum lugar'], ['4768 / 4769', 'Tíquete Kerberos (TGT / serviço)', 'Volume anormal pode ser kerberoasting'], ['4776', 'Autenticação NTLM', 'Mapeie para reduzir o uso'], ['7045', 'Serviço instalado (log Sistema)', 'Execução remota e persistência'], ['1102', 'Log de segurança limpo', 'Investigue sempre']];
