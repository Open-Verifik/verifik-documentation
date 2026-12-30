# Guia da API de verificação de identidade

> Saiba como verificar identidades com a API de verificação de identidade da Verifik. Valide documentos oficiais, informações pessoais e dados de identidade com uma única integração, simples para desenvolvedores.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/ekyc-identity-verification-guide/

**Verificação rápida, segura e automatizada**

Verificar corretamente documentos oficiais é fundamental para cumprir as normas de KYC (Know your customer) / AML (prevenção à lavagem de dinheiro), prevenir fraudes e gerar confiança nas transações digitais.

Com a Verifik, você valida documentos oficiais em segundos, cruzando as informações capturadas do documento com fontes governamentais locais e internacionais.

Na era digital, esses dados são essenciais para:

- Autenticação de usuários.
- Onboarding digital.
- Prevenção de fraudes.
- Conformidade regulatória.
- Assinaturas eletrônicas e contratos.
- Acesso a serviços financeiros, seguros, educação, telecomunicações e muito mais.

## Tipos de documentos oficiais

Cada país tem um conjunto de documentos oficiais. Entre os mais comuns estão:

- **Documento de identidade (carteira nacional de identidade):** principal identificação na maioria dos países da América Latina e da Europa, mas menos comum em países cujo sistema jurídico segue o common law. Inclui foto, assinatura, número único, dados pessoais e, às vezes, impressões digitais.
- **Passaporte:** documento de viagem internacional emitido pela autoridade competente do país.
- **Carteiras de identidade para menores:** identificação oficial de pessoas abaixo da maioridade legal.
- **Carteira de motorista:** em alguns países, especialmente nos Estados Unidos e no Canadá, é amplamente usada como principal documento de identificação.

## O que é um documento de identidade?

Um documento de identidade é um registro oficial emitido por uma autoridade governamental (latino-americana ou europeia) que identifica de forma única uma pessoa ou cidadão daquele país. Na maioria dos países ibero-americanos e europeus, a identidade nacional é obrigatória e é o principal mecanismo para validar a identidade ou confirmar a cidadania, enquanto em jurisdições de tradição jurídica anglo-americana ela costuma ter um papel menor no dia a dia.

O documento normalmente inclui informações como nome, data de nascimento, número de identificação, fotografia e assinatura. Cada país usa sua própria terminologia; o guia a seguir resume os identificadores mais usados.

## Guia de documentos de identidade

Cada país usa sistemas próprios de identificação de cidadãos, com seus respectivos termos. A Verifik unifica todos eles em um único parâmetro de busca.

**Identificadores por país:**

- [**CI** (Cédula de Identidad) ou carteira de identidade:](https://verifik.co/en/identity-verification-latam/) Bolívia, Brasil, Chile, Costa Rica, Equador, Nicarágua, Uruguai, Venezuela.
- [**DNI** (Documento Nacional de Identidad) ou documento nacional de identidade:](https://verifik.co/en/dni-verification-latin-america/) Argentina, Espanha, Honduras, Peru.
- [**CC** (Cédula de Ciudadanía) ou cédula de cidadania:](https://verifik.co/en/identity-verification-colombia/) Colômbia.
- [**CURP** (Clave Única de Registro de Población) ou código único de registro populacional:](https://verifik.co/en/identity-verification-curp-mexico/) México.
- [**DPI** (Documento Personal de Identificación) ou documento pessoal de identificação:](https://verifik.co/en/identity-verification-dpi-guatemala/) Guatemala.
- [**DUI** (Documento Único de Identidad) ou documento único de identidade:](https://verifik.co/en/identity-verification-dui-el-salvador/) El Salvador.
- [**CIE** (Cédula de Identidad y Electoral) ou cédula de identidade e eleitoral:](https://verifik.co/en/identity-verification-cie-dominican-republic/) República Dominicana.
- [**CIC** (Cédula de Identidad Civil) ou cédula de identidade civil:](https://verifik.co/en/identity-verification-cic-paraguay/) Paraguai.
- [**CID** (Cédula de Identidad Personal) ou cédula de identidade pessoal:](https://verifik.co/en/identity-verification-cip-panama/) Panamá.
- **Carné de Identidad ou carteira de identidade:** Cuba.

![Guia regional de identificadores de documentos de identidade](/img/regional-identity-document-guide.png)

## Quais documentos de identidade podem ser validados com a Verifik?

A Verifik oferece verificação de documentos oficiais de identidade de **20 países**, incluindo Argentina, Bolívia, Brasil, Canadá, Chile, Colômbia, Costa Rica, República Dominicana, Equador, El Salvador, Guatemala, Honduras, México, Panamá, Paraguai, Peru, Espanha, Estados Unidos, Uruguai e Venezuela.

## Como fazemos

    How Verifik validates information

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="8" width="24" height="30" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="16" y1="16" x2="28" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="20" x2="28" y2="20" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="24" x2="24" y2="24" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="32" cy="32" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="36" y1="36" x2="42" y2="42" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Document reading</h3>
        Optical character recognition (OCR) enables automatic reading of the document.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="24" cy="12" rx="13" ry="4" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M11 12 L11 24 Q11 28 24 28 Q37 28 37 24 L37 12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M11 24 L11 36 Q11 40 24 40 Q37 40 37 36 L37 24" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Cross-checks with official sources</h3>
        Queries against national registries depending on country availability.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M19 24 L23 28 L31 18" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Digital forensic checks</h3>
        We detect edits, alterations, and forged documents.

## Setores que atendemos

    Strategic Use Cases

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Financial Services</h3>
        Streamline onboarding, KYC compliance, and risk assessment for new customers.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 8 L32 12 L32 20 L24 24 L16 20 L16 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="20" width="24" height="20" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="22" y1="28" x2="26" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="26" y1="28" x2="22" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Insurance & Insurtech</h3>
        Verify policyholder identity and ensure accurate underwriting with instant validation.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="20" width="32" height="16" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="24" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="28" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="28" r="1.5" fill="#1976d2"/>
            <rect x="24" y="24" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="28" cy="28" r="1.5" fill="#1976d2"/>
            <circle cx="32" cy="28" r="1.5" fill="#1976d2"/>
            <rect x="14" y="14" width="20" height="8" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>E-Commerce & Marketplaces</h3>
        Build trust in online transactions and prevent account fraud with instant identity checks.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="20" width="28" height="16" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="14" y="24" width="6" height="8" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="14" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="18" cy="32" r="1.5" fill="#1976d2"/>
            <rect x="22" y="24" width="14" height="6" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <rect x="24" y="12" width="10" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="26" y1="16" x2="32" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="26" y1="18" x2="32" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fintech & Payments</h3>
        Accelerate user onboarding and maintain regulatory compliance across markets.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Healthcare & Telemedicine</h3>
        Verify patient identity and ensure HIPAA compliance in remote healthcare services.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="12" width="20" height="24" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="20" y="26" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="24" cy="30" r="1.5" fill="#1976d2"/>
            <path d="M16 10 L18 12 L18 10 L20 12" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M28 10 L30 12 L30 10 L32 12" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Government & Compliance</h3>
        Support regulatory oversight and ensure citizens meet legal requirements for services.

## Benefícios para a sua empresa

A validação adequada de documentos permite que nossos clientes:

- Reduzir fraudes no onboarding
- Cumpram as exigências regulatórias de KYC e AML
- Automatizem processos e reduzam custos operacionais
- Melhorar o tempo de cadastro de usuários
- Integração de API simples e segura
- Verificação em segundos

## Pronto para validar documentos de identidade com segurança?

👉 [**Solicite uma demonstração personalizada**](https://verifik.co/agendar-sesion/)
