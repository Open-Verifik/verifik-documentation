# 本人確認 API ガイド

> Verifik の本人確認 API を使った本人確認の方法を紹介します。開発者に使いやすい 1 つの連携で、政府発行の身分証明書、個人情報、本人データを検証できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/ekyc-identity-verification-guide/

**迅速・安全・自動の確認**

公的書類を適切に確認することは、KYC（Know your customer）/ AML（マネーロンダリング対策）規制への準拠、不正防止、デジタル取引における信頼構築の鍵です。

Verifik を使えば、書類から取得した情報を国内外の政府ソースと照合し、数秒で公的書類を検証できます。

デジタル時代において、このデータは次の用途に不可欠です。

- ユーザー認証。
- デジタルオンボーディング。
- 不正防止。
- 規制遵守。
- 電子署名と契約。
- 金融サービス、保険、教育、通信などの利用。

## 公的書類の種類

各国にはそれぞれの公的書類があります。代表的なものは次のとおりです。

- **身分証明書（国民 ID カード）:** ほとんどのラテンアメリカ諸国と欧州諸国で主要な身分証明手段ですが、コモンロー体系の国ではあまり一般的ではありません。写真、署名、固有番号、個人データが含まれ、指紋が含まれる場合もあります。
- **パスポート:** その国の所管当局が発行する国際渡航文書です。
- **未成年者用の身分証明書:** 法定成年年齢に達していない人の公的な身分証明書です。
- **運転免許証:** 一部の国、特に米国とカナダでは、主要な身分証明書として広く使われています。

## 身分証明書とは？

身分証明書とは、（ラテンアメリカまたは欧州の）政府機関が発行し、その国の個人または国民を一意に識別する公的な記録です。ほとんどのイベロアメリカ諸国と欧州諸国では国民 ID の所持が義務で、本人確認や市民権確認の主要な手段となっています。一方、英米法の伝統に基づく法域では、日常生活での役割は比較的小さい傾向にあります。

通常、氏名、生年月日、識別番号、写真、署名などの情報が記載されています。用語は国によって異なるため、以下のガイドに一般的な識別子をまとめています。

## 身分証明書ガイド

国ごとに異なる国民識別制度と用語が使われています。Verifik はこれらを 1 つの検索パラメータに統合しています。

**国別の識別子:**

- [**CI**（Cédula de Identidad）または身分証明書:](https://verifik.co/en/identity-verification-latam/) ボリビア、ブラジル、チリ、コスタリカ、エクアドル、ニカラグア、ウルグアイ、ベネズエラ。
- [**DNI**（Documento Nacional de Identidad）または国民身分証明書:](https://verifik.co/en/dni-verification-latin-america/) アルゼンチン、スペイン、ホンジュラス、ペルー。
- [**CC**（Cédula de Ciudadanía）または市民カード:](https://verifik.co/en/identity-verification-colombia/) コロンビア。
- [**CURP**（Clave Única de Registro de Población）または住民登録固有コード:](https://verifik.co/en/identity-verification-curp-mexico/) メキシコ。
- [**DPI**（Documento Personal de Identificación）または個人識別文書:](https://verifik.co/en/identity-verification-dpi-guatemala/) グアテマラ。
- [**DUI**（Documento Único de Identidad）または統一身分証明書:](https://verifik.co/en/identity-verification-dui-el-salvador/) エルサルバドル。
- [**CIE**（Cédula de Identidad y Electoral）または身分・選挙人カード:](https://verifik.co/en/identity-verification-cie-dominican-republic/) ドミニカ共和国。
- [**CIC**（Cédula de Identidad Civil）または市民身分証明書:](https://verifik.co/en/identity-verification-cic-paraguay/) パラグアイ。
- [**CID**（Cédula de Identidad Personal）または個人身分証明書:](https://verifik.co/en/identity-verification-cip-panama/) パナマ。
- **Carné de Identidad または身分証明書:** キューバ。

![地域別 身分証明書識別子ガイド](/img/regional-identity-document-guide.png)

## Verifik で検証できる身分証明書は？

Verifik は、アルゼンチン、ボリビア、ブラジル、カナダ、チリ、コロンビア、コスタリカ、ドミニカ共和国、エクアドル、エルサルバドル、グアテマラ、ホンジュラス、メキシコ、パナマ、パラグアイ、ペルー、スペイン、米国、ウルグアイ、ベネズエラを含む **20 か国**の公的身分証明書の確認に対応しています。

## Verifik の仕組み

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

## 対応業界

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

## 企業にとってのメリット

適切な書類検証により、お客様は次のことを実現できます。

- オンボーディング時の不正を削減
- KYC と AML の規制要件への対応
- プロセスの自動化と運用コストの削減
- ユーザー登録時間を短縮
- シンプルで安全な API 連携
- 数秒で確認

## 身分証明書を安全に検証する準備はできましたか？

👉 [**個別デモを申し込む**](https://verifik.co/agendar-sesion/)
