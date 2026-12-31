# 身份核验 API 指南

> 了解如何使用 Verifik 的身份核验 API 核验身份。只需一次便于开发者使用的集成，即可验证政府证件、个人信息和身份数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/ekyc-identity-verification-guide/

**快速、安全、自动化的核验**

正确核验官方证件，是遵守 KYC（Know your customer）/ AML（反洗钱）法规、防范欺诈以及在数字交易中建立信任的关键。

借助 Verifik，您可以将从证件采集的信息与本地及国际政府来源交叉核对，数秒内验证官方证件。

在数字时代，这些数据对以下方面至关重要：

- 用户身份认证。
- 数字化开户。
- 欺诈防范。
- 法规合规。
- 电子签名与合同。
- 使用金融服务、保险、教育、电信等。

## 官方证件类型

每个国家都有一套官方证件。最常见的包括：

- **身份证件（国民身份证）：** 在大多数拉丁美洲和欧洲国家是主要身份证明，但在普通法系国家较少见。证件包含照片、签名、唯一号码、个人数据，有时还包括指纹。
- **护照：** 由所属国主管机关签发的国际旅行证件。
- **未成年人身份证：** 未达法定成年年龄者的官方身份证明。
- **驾照：** 在一些国家，尤其是美国和加拿大，驾照被广泛用作主要身份证件。

## 什么是身份证件？

身份证件是由（拉丁美洲或欧洲的）政府机关签发的官方记录，用于唯一标识该国的个人或公民。在大多数伊比利亚美洲和欧洲国家，国民身份证是强制性的，也是验证身份或确认公民身份的主要手段；而在源自英美法律传统的司法辖区，其日常作用往往较小。

证件通常包含姓名、出生日期、身份号码、照片和签名等信息。各国使用各自的术语；以下指南汇总了常见的标识符。

## 身份证件指南

不同国家使用不同的公民身份识别系统和相应术语。Verifik 将它们统一为单一的查询参数。

**各国标识：**

- [**CI**（Cédula de Identidad）即身份证：](https://verifik.co/en/identity-verification-latam/)玻利维亚、巴西、智利、哥斯达黎加、厄瓜多尔、尼加拉瓜、乌拉圭、委内瑞拉。
- [**DNI**（Documento Nacional de Identidad）即国民身份证件：](https://verifik.co/en/dni-verification-latin-america/)阿根廷、西班牙、洪都拉斯、秘鲁。
- [**CC**（Cédula de Ciudadanía）即公民身份证：](https://verifik.co/en/identity-verification-colombia/)哥伦比亚。
- [**CURP**（Clave Única de Registro de Población）即唯一人口登记代码：](https://verifik.co/en/identity-verification-curp-mexico/)墨西哥。
- [**DPI**（Documento Personal de Identificación）即个人身份识别证件：](https://verifik.co/en/identity-verification-dpi-guatemala/)危地马拉。
- [**DUI**（Documento Único de Identidad）即唯一身份证件：](https://verifik.co/en/identity-verification-dui-el-salvador/)萨尔瓦多。
- [**CIE**（Cédula de Identidad y Electoral）即身份与选举证：](https://verifik.co/en/identity-verification-cie-dominican-republic/)多米尼加共和国。
- [**CIC**（Cédula de Identidad Civil）即公民身份证：](https://verifik.co/en/identity-verification-cic-paraguay/)巴拉圭。
- [**CID**（Cédula de Identidad Personal）即个人身份证：](https://verifik.co/en/identity-verification-cip-panama/)巴拿马。
- **Carné de Identidad 即身份证：** 古巴。

![身份证件标识符地区指南](/img/regional-identity-document-guide.png)

## Verifik 可以验证哪些身份证件？

Verifik 支持 **20 个国家**的官方身份证件核验，包括阿根廷、玻利维亚、巴西、加拿大、智利、哥伦比亚、哥斯达黎加、多米尼加共和国、厄瓜多尔、萨尔瓦多、危地马拉、洪都拉斯、墨西哥、巴拿马、巴拉圭、秘鲁、西班牙、美国、乌拉圭和委内瑞拉。

## 我们如何实现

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

## 我们服务的行业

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

## 为您的企业带来的好处

妥善的证件验证让我们的客户能够：

- 减少开户欺诈
- 满足 KYC 和 AML 监管要求
- 实现流程自动化并降低运营成本
- 缩短用户注册时间
- 简单安全的 API 集成
- 数秒内完成核验

## 准备好安全地验证身份证件了吗？

👉 [**申请个性化演示**](https://verifik.co/agendar-sesion/)
