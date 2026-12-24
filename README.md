# De cabo a cabo

Curso interativo de redes, infraestrutura e segurança, em português, do zero ao avançado. Roda no navegador, sem instalação e sem cadastro.

O nome vem do cabo de rede: ele tem 4 pares de fios, e o curso tem 4 níveis, um por cor. A tela inicial é um rack em que cada porta é um módulo. Ao acertar 70% das questões, o cabo daquela porta é conectado.

## Como usar

1. Baixe o projeto em **Code > Download ZIP** e extraia a pasta.
2. Abra o `index.html` no navegador.
3. Faça sempre o **próximo passo** indicado na tela inicial. A trilha tem 50 passos e traz aulas, chamados, laboratório e provas na hora certa. A revisão do dia e a correção dos erros entram quando são necessárias.

O progresso fica salvo no próprio navegador. Ele não passa para outro navegador ou aparelho e se perde se você limpar os dados de navegação.

## O que tem no curso

- **30 módulos**, cerca de 80 horas de estudo
- **211 questões** com explicação, caderno de erros e provas
- **11 simuladores**, como cálculo de sub-rede, linha de comando no estilo Cisco, firewall e análise de logs
- **9 protocolos animados**, passo a passo
- **11 chamados** de suporte para investigar em um terminal simulado
- **191 cartões** de revisão espaçada
- **Laboratório real em 12 etapas**, com máquinas virtuais no Hyper-V

## Conteúdo

| Nível | Módulos | Temas |
|---|---|---|
| 1. Fundamentos | 1 a 6 | Modelo em camadas, cabos, Ethernet, IPv4 e sub-redes |
| 2. A rede funcionando | 7 a 12 | TCP e UDP, DNS, DHCP, Wi-Fi e diagnóstico |
| 3. Infraestrutura | 13 a 21 | VLANs, roteamento, NAT, IPv6, Active Directory, virtualização, Linux e operação |
| 4. Segurança | 22 a 30 | Ataques, firewall, criptografia, VPN, identidade, resposta a incidentes, nuvem e projeto final |

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página e estilos |
| `app.js` | Navegação, progresso, questões, revisão e provas |
| `trilha.js` | Ordem do curso e escolha do próximo passo |
| `labs.js` | Simuladores e protocolos animados |
| `c1.js` a `c4.js` | Aulas de cada nível |
| `extra.js` | Chamados, laboratório real e consulta rápida |

Feito em HTML, CSS e JavaScript puros, sem dependências para instalar.

## Observações

- A empresa, as pessoas e os registros usados nos exercícios são fictícios.
- Os comandos do laboratório real ainda não foram testados em um Windows Server. Use máquinas virtuais isoladas.
- As certificações mudam com frequência. Confirme as versões nos sites oficiais.
