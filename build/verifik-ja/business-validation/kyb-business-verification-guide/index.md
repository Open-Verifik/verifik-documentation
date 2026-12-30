# 企業確認 API ガイド

> Verifik の企業確認 API で企業を確認する方法をご紹介します。1 つの連携で、企業登録、税務情報、法的ステータス、KYB データを検証できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/kyb-business-verification-guide/

**即時かつ信頼性の高い企業情報で KYB プロセスを効率化できます。**

企業登録は、納税者登録や納税者識別番号などとも呼ばれ、ラテンアメリカとヨーロッパにおける企業の主要な法的識別子です。会社名、住所、事業体の種類、登録日などの関連情報を確認できます。

Verifik なら、自動分析、公式ソースへのアクセス（国により異なる）、KYB プロセス向けに設計された不正防止技術により、企業記録を数秒で確認・検証できます。

デジタル時代において、このデータは次の用途に不可欠です。

- 企業確認
- デジタル登録
- 不正防止
- 規制遵守
- 電子署名と契約
- 金融サービス、保険、教育、通信などの利用

## 包括的な企業情報

企業登録番号は単なる識別子ではなく、企業の法的プロフィール全体への入り口です。企業識別子を照会すると、Verifik は次のような重要なデータを提供します。

- **法人の確認:** 会社名、登録日、法的ステータス、事業体の種類を確認できます。
- **税務・コンプライアンス状況:** 納税者識別番号、有効な登録、規制上の状況を検証できます。
- **企業構造:** 事業形態、資本構成、許可された事業活動に関する情報を参照できます。
- **管理情報:** 登録住所、連絡先、行政上のステータスを確認できます。

*注: データの提供状況は、国や各登録機関の規則によって異なります。*

## グローバル対応と地域別の用語

企業登録は、法人（国によっては個人納税者も含む）を認証するために政府機関が発行する公式の識別子です。ラテンアメリカとヨーロッパでは、企業を公式に識別、照会、確認するための主要な手段となっています。

RUC、NIT、CUIT、CNPJ、CIF、EIN など、名称や形式は国によって異なりますが、公的・民間機関に対して事業体の法的および税務上の存在を証明するという役割は共通しています。

Verifik は、現地の形式、過去の表記の違い、法域固有の構造に対応してこうした地域差を標準化し、KYB プロセス、コンプライアンス、国際的な企業検証を容易にします。

## 地域別の企業識別子ガイド

企業識別に使われる用語や形式は国によって異なります。Verifik は、これらを 1 つの検索パラメータに統一しています。

**国別の識別子:**
- **RUC**（Registro Único de Contribuyente）: パナマ、パラグアイ、ペルー
- **CUIT**（Clave Única de Identificación Tributaria）: アルゼンチン
- **NIT**（Número de Identificación Tributaria）: ボリビア、コロンビア
- **CNPJ**（Cadastro Nacional de Pessoas Jurídicas）: ブラジル
- **RUT**（Rol Único Tributario）: チリ
- **NITE**（Número de Identificación Tributaria Especial）: コスタリカ
- **FME**（Folio Mercantil Electrónico）: メキシコ
- **NIF**（Número de Identificación Fiscal）: スペイン

![地域別の企業識別子の完全ガイド: RUC（パナマ、パラグアイ、ペルー）、CUIT（アルゼンチン）、NIT（ボリビア、コロンビア）、CNPJ（ブラジル）、RUT（チリ）、NITE（コスタリカ）、FME（メキシコ）、NIF（スペイン）](/img/regional-business-identifier-guide.png)

## Verifik で検証できる企業記録は？

Verifik は、アルゼンチン、ボリビア、ブラジル、カナダ、チリ、コロンビア、コスタリカ、メキシコ、パナマ、パラグアイ、ペルー、スペイン、米国の 13 か国の公式な身分証明書類の確認に対応しています。

## Verifik の仕組み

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

## メリット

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

## ユースケース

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

## 企業にとってのメリット

- 企業不正の削減
- 検証済みで信頼できる照会
- 規制遵守
- 自動検証
- プロセスの迅速化
- 業務上・法務上の安全性
- 社内システムとの連携
- 大量の照会に最適

## Verifik で企業登録を確認・検証

信頼できるデータで業務を加速し、リスクを減らし、より安全な意思決定を行えます。

👉 [**デモを予約する**](https://verifik.co/agendar-sesion/)
