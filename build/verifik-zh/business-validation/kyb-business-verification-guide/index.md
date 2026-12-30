# 企业核验 API 指南

> 了解如何使用 Verifik 的企业核验 API 核验公司。通过一次集成即可验证企业注册、税务信息、法律状态和 KYB 数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/kyb-business-verification-guide/

**借助即时、权威的企业信息简化 KYB 流程。**

企业注册，也称纳税人登记、税务识别号等，是拉丁美洲和欧洲公司的主要法定标识。这些记录提供公司名称、地址、实体类型、注册日期及其他相关信息。

借助 Verifik，您可以通过自动化分析、访问官方来源（视国家而定）以及专为 KYB 流程设计的反欺诈技术，在数秒内查询和验证企业记录。

在数字时代，这些数据对以下方面至关重要：

- 企业核验
- 数字化注册
- 欺诈防范
- 法规合规
- 电子签名与合同
- 获取金融服务、保险、教育、电信等

## 全面的企业信息

企业注册号不仅仅是一个标识，它还能打开公司完整的法律档案。通过查询企业标识，Verifik 可提供以下关键数据：

- **法律实体核验：** 确认公司名称、注册日期、法律状态和实体类型。
- **税务与合规状态：** 验证税务识别号、有效登记和监管状态。
- **公司结构：** 获取企业类型、资本结构和获准经营活动的信息。
- **行政数据：** 核实注册地址、联系方式和行政状态。

*注意：数据可用性因国家和具体登记机构的规定而异。*

## 全球覆盖与地区术语

企业注册是由政府机构签发的官方标识，用于确认法律实体，在某些国家还包括个人纳税人。在拉丁美洲和欧洲，这些注册是正式识别、查询和核验公司的主要机制。

尽管各国使用不同的名称和格式，例如 RUC、NIT、CUIT、CNPJ、CIF 或 EIN，但它们的作用相同：向公共和私营机构证明实体在法律和税务上的存在。

Verifik 对这些地区差异进行标准化，处理本地格式、历史变体和各司法辖区特有的结构，从而便利 KYB 流程、合规以及国际企业验证。

## 各地区企业标识符指南

不同国家使用不同的企业标识术语和格式。Verifik 将其统一为一个搜索参数：

**各国标识：**
- **RUC**（Registro Único de Contribuyente）：巴拿马、巴拉圭、秘鲁
- **CUIT**（Clave Única de Identificación Tributaria）：阿根廷
- **NIT**（Número de Identificación Tributaria）：玻利维亚、哥伦比亚
- **CNPJ**（Cadastro Nacional de Pessoas Jurídicas）：巴西
- **RUT**（Rol Único Tributario）：智利
- **NITE**（Número de Identificación Tributaria Especial）：哥斯达黎加
- **FME**（Folio Mercantil Electrónico）：墨西哥
- **NIF**（Número de Identificación Fiscal）：西班牙

![地区企业标识完整指南：RUC（巴拿马、巴拉圭、秘鲁）、CUIT（阿根廷）、NIT（玻利维亚、哥伦比亚）、CNPJ（巴西）、RUT（智利）、NITE（哥斯达黎加）、FME（墨西哥）、NIF（西班牙）](/img/regional-business-identifier-guide.png)

## Verifik 可以验证哪些企业记录？

Verifik 支持核验来自 13 个国家的官方身份证件，包括阿根廷、玻利维亚、巴西、加拿大、智利、哥伦比亚、哥斯达黎加、墨西哥、巴拿马、巴拉圭、秘鲁、西班牙和美国。

## 我们如何实现

    How does Verifik validate business records?

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="22" cy="22" r="12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="31" y1="31" x2="40" y2="40" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Consult with official sources</h3>
        According to the country, access authorized business registries to determine legal status and history.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="14" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M12 38 Q12 28 24 28 Q36 28 36 38" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <line x1="40" y1="10" x2="40" y2="20" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="35" y1="15" x2="45" y2="15" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Real-time data</h3>
        Get information in seconds to make immediate decisions.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="20" y1="22" x2="28" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="28" y1="22" x2="20" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fraud detection</h3>
        Identify shell companies, duplicate records, or registries with inconsistencies.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="18,16 10,24 18,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="30,16 38,24 30,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="26" y1="12" x2="22" y2="36" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Query via API or Web app</h3>
        Integrate Verifik into your platform's workflow in just a few hours.

## 优势

    Core Capabilities

          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="28" cy="28" r="14" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="36" y1="36" x2="46" y2="46" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="48" cy="16" r="5" fill="#1976d2"/>
            <polygon points="50,14.5 51.5,16 50,17.5" fill="#ffffff"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Official Source Integration</h3>
        We connect directly with government business registries to ensure you receive the most authoritative legal and administrative data available.

          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="20" r="10" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="40" cy="20" r="10" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M14 38 Q32 34 50 38" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M14 46 Q32 42 50 46" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="44" cy="18" r="5" fill="#1976d2"/>
            <polygon points="45.5,16.5 47,18 45.5,19.5" fill="#ffffff"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Real-Time Intelligence</h3>
        Access up-to-the-second data to support immediate decision-making in high-volume B2B environments.

          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 24 Q32 18 40 24 Q40 28 32 32 Q24 28 24 24 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="20" y="32" width="24" height="10" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="26" cy="42" r="2.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="38" cy="42" r="2.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="48" cy="26" r="5" fill="#1976d2"/>
            <polygon points="49.5,24.5 51,26 49.5,27.5" fill="#ffffff"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Advanced Fraud Prevention</h3>
        Automatically detect shell companies, inactive entities, and inconsistencies in registration data to minimize risk.

          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 20 L22 20 L22 26 L28 26 L28 20 L34 20 L34 26" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20 32 Q24 30 28 32 Q28 36 24 38 Q20 36 20 32" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M32 16 Q36 14 40 16 Q40 20 36 22 Q32 20 32 16" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="48" cy="20" r="5" fill="#1976d2"/>
            <polygon points="49.5,18.5 51,20 49.5,21.5" fill="#ffffff"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Flexible Integration</h3>
        Seamlessly integrate via our robust API for automated workflows or use our intuitive Web Dashboard for manual queries.

## 使用场景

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
        Streamline onboarding, KYC/KYB compliance, and risk assessment for corporate clients.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 8 L32 12 L32 20 L24 24 L16 20 L16 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="20" width="24" height="20" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="22" y1="28" x2="26" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="26" y1="28" x2="22" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Insurance & Insurtech</h3>
        Verify corporate entities before underwriting policies and processing claims.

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

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>B2B Marketplaces</h3>
        Build trust in vendor onboarding and ensure all partners meet legal requirements.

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

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Supply Chain & Procurement</h3>
        Validate supplier credentials and ensure compliance before entering contracts.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fintech & Payments</h3>
        Accelerate merchant onboarding and maintain regulatory compliance across markets.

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
        Support regulatory oversight and ensure entities meet legal requirements for operations.

## 为您的企业带来的好处

- 减少企业欺诈
- 经过核实的可靠查询
- 法规合规
- 自动验证
- 更快的流程
- 运营与法律保障
- 与内部系统集成
- 非常适合高容量查询

## 使用 Verifik 查询和验证企业注册

借助可靠数据加速流程、降低风险，并做出更稳妥的决策。

👉 [**预约演示**](https://verifik.co/agendar-sesion/)
