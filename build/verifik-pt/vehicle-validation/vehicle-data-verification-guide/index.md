# Guia da API de verificação de veículos

> Saiba como verificar informações de veículos usando a API de verificação de veículos da Verifik. Acesse registros, propriedade, seguro e dados do veículo em uma única integração.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/vehicle-data-verification-guide/

Os registros de veículos, também conhecidos como placas ou patentes, são o principal meio de identificar legalmente um veículo. Eles fornecem informações sobre propriedade, histórico, especificações técnicas, ocorrências legais e situação administrativa do carro ou da moto.

Com a Verifik, sua empresa pode consultar e validar registros de veículos em segundos, com análise automatizada, acesso a fontes oficiais (dependendo do país) e tecnologia antifraude projetada para processos de KYC, logística, seguros e mobilidade.

## O que é o registro de um veículo?

O número de registro do veículo é um código único atribuído pela autoridade de trânsito de cada país. Sua função é: i) identificar oficialmente o veículo, ii) associá-lo a um proprietário ou entidade, iii) registrar sua situação legal e técnica, iv) facilitar os controles administrativos e de trânsito.

Dependendo do país, os números de registro podem incluir:

- Combinações alfanuméricas
- Códigos regionais
- Formatos especiais para táxis, transporte público, veículos diplomáticos, carros de aluguel etc.
- Placas temporárias ou oficiais
- Cores diferenciadas por uso ou categoria

## Quais informações podem ser acessadas com um número de registro?

Uma placa permite acessar dados importantes, como:

- Nome do proprietário atual
- Proprietários anteriores
- Marca, modelo, cor e características
- Status do registro
- Status do seguro obrigatório
- Inspeção técnica ou vistoria do veículo
- Registros de roubo ou recuperação
- Gravames ou restrições
- Histórico do veículo

Essas informações podem variar conforme o país e a disponibilidade oficial.

## Sistemas de registro de veículos em diferentes países

Cada país adota seu próprio sistema, com códigos, cores e estruturas diferentes. A Verifik é capaz de interpretar:

- Formatos regionais
- Atualizações históricas das placas
- Diferenças entre placas antigas e novas
- Categorias especiais
- Elementos visuais de segurança

Isso permite uma validação precisa, independentemente da origem do veículo.

![Guia de terminologia de veículos](/img/vehicle-terminology-guide.png)

## Quais registros de veículos podem ser validados com a Verifik?

A Verifik facilita a verificação de registros oficiais de veículos de 11 países, incluindo Argentina, Bolívia, Brasil, Chile, Colômbia, Costa Rica, Equador, México, Paraguai, Peru e Estados Unidos.

**Placas por país:**

- [Número da placa da Colômbia](https://verifik.co/en/verify-vehicle-license-plate-colombia/)
- [Número da placa do Peru](https://verifik.co/en/verify-vehicle-license-plate-peru/)
- [Número da placa do México](https://verifik.co/en/verify-vehicle-license-plate-mexico/)
- [Número da placa da Argentina](https://verifik.co/en/verify-vehicle-license-plate-argentina/)
- [Número da placa do Chile](https://verifik.co/en/verify-vehicle-license-plate-chile/)
- [Número da placa dos EUA](https://verifik.co/consulta-placa-vehicular-eeuu/)
- [Número da placa do Brasil](https://verifik.co/consultar-placa-vehicular-brasil/)

## Como fazemos

    How does Verifik validate vehicle registrations?

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="22" cy="22" r="12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="31" y1="31" x2="40" y2="40" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Consult with official sources</h3>
        According to the country, access authorized vehicle registries to determine legal status and history.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="14" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M12 38 Q12 28 24 28 Q36 28 36 38" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <line x1="40" y1="10" x2="40" y2="20" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="35" y1="15" x2="45" y2="15" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Real time data</h3>
        Get information in seconds to make immediate decisions.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="20" y1="22" x2="28" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="28" y1="22" x2="20" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fraud detection</h3>
        Identifies reports of theft, duplicates, or license plates with inconsistencies.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="18,16 10,24 18,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="30,16 38,24 30,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="26" y1="12" x2="22" y2="36" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Query via API or Web app</h3>
        Integrate Verifik into your platform's workflow in just a few hours.

## Setores

    Who needs to verify license plates?

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M19 24 L23 28 L31 18" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Insurance companies</h3>
        Check background information before issuing policies.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="22" width="22" height="14" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M28 26 L36 26 L42 30 L42 36 L28 36 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="14" cy="38" r="3.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="34" cy="38" r="3.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="10" y1="28" x2="22" y2="28" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fleets and logistics</h3>
        Control the actual registration of your vehicles and drivers.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="6" width="20" height="34" rx="3" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="24" cy="36" r="1.5" fill="#1976d2"/>
            <rect x="18" y="14" width="12" height="10" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <line x1="22" y1="22" x2="26" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Mobility applications</h3>
        Verify that the vehicle matches the license plate reported by the driver.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="8" width="24" height="32" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="16" y1="16" x2="28" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="20" x2="28" y2="20" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="24" x2="24" y2="24" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <path d="M16 32 L20 32 L20 36 L24 36 L24 32 L28 32" stroke="#1976d2" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Renting and leasing</h3>
        Avoid risks in vehicle contracting or delivery.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 20 L24 10 L38 20 L38 38 L10 38 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="18" y="26" width="12" height="12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="24" y1="26" x2="24" y2="38" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Buy and Sell / Dealers</h3>
        Check history to prevent fraud and protect the buyer.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="24,6 40,16 40,20 8,20 8,16" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="10" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="22" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="34" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="6" y1="40" x2="42" y2="40" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Public entities</h3>
        Inspection, surveillance and operational control processes.

## Benefícios para a sua empresa

- Menos fraudes com veículos
- Consultas verificadas e confiáveis
- Conformidade regulatória
- Menos validação manual
- Processos mais rápidos
- Segurança operacional e jurídica
- Integração com sistemas internos
- Ideal para consultas em grande volume

## Consulte e valide registros de veículos com a Verifik

Acelere seus processos, reduza riscos e tome decisões mais seguras com dados confiáveis.

👉 [**Agende uma demonstração**](https://verifik.co/agendar-sesion/)
