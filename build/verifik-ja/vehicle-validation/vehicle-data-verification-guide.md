# 車両確認 API ガイド

> Verifik の車両確認 API で車両情報を確認する方法を説明します。1 つの連携で、登録記録、所有者、保険、車両データを利用できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/vehicle-data-verification-guide/

ナンバープレートやパテンテ（patente）とも呼ばれる車両登録書類は、車両を法的に識別する主な手段です。自動車やオートバイの所有者、履歴、技術仕様、法的な届出、行政上のステータスに関する情報が得られます。

Verifik を使えば、自動分析、公式ソースへのアクセス（国による）、KYC・物流・保険・モビリティ向けに設計された不正防止技術により、車両登録書類を数秒で照会・検証できます。

## 車両登録とは何ですか？

車両登録番号は、各国の交通当局が割り当てる固有のコードです。その役割は、i) 車両を公式に識別する、ii) 所有者や法人と関連付ける、iii) 法的・技術的なステータスを記録する、iv) 行政上および交通上の管理を容易にする、ことです。

国によって、登録番号には次のようなものがあります。

- 英数字の組み合わせ
- 地域コード
- タクシー、公共交通、外交官車両、レンタカーなどの特別な形式
- 仮ナンバーまたは公用ナンバー
- 用途や区分ごとに異なる色

## 登録番号でどのような情報を確認できますか？

ナンバーから、次のような主要データを確認できます。

- 現在の所有者名
- 過去の所有者
- メーカー、モデル、色、特徴
- 登録ステータス
- 強制保険のステータス
- 技術検査または車検
- 盗難届または回収の記録
- 担保権または制限
- 車両の履歴

これらの情報は、国や公式データの提供状況によって異なる場合があります。

## 各国の車両登録制度

各国は、異なるコード、色、構造を持つ独自の制度を採用しています。Verifik は次の内容を読み取れます。

- 地域別の形式
- ナンバーの変更履歴
- 新旧ナンバーの違い
- 特別な区分
- 目視で確認できるセキュリティ機能

これにより、車両の登録国を問わず正確な検証が可能になります。

![車両用語ガイド](/img/vehicle-terminology-guide.png)

## Verifik で検証できる車両登録はどれですか？

Verifik は、アルゼンチン、ボリビア、ブラジル、チリ、コロンビア、コスタリカ、エクアドル、メキシコ、パラグアイ、ペルー、米国の 11 か国の公式車両登録の確認に対応しています。

**国別のナンバー:**

- [コロンビアのナンバー](https://verifik.co/en/verify-vehicle-license-plate-colombia/)
- [ペルーのナンバー](https://verifik.co/en/verify-vehicle-license-plate-peru/)
- [メキシコのナンバー](https://verifik.co/en/verify-vehicle-license-plate-mexico/)
- [アルゼンチンのナンバー](https://verifik.co/en/verify-vehicle-license-plate-argentina/)
- [チリのナンバー](https://verifik.co/en/verify-vehicle-license-plate-chile/)
- [米国のナンバー](https://verifik.co/consulta-placa-vehicular-eeuu/)
- [ブラジルのナンバー](https://verifik.co/consultar-placa-vehicular-brasil/)

## Verifik の仕組み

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

## 業界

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

## 企業にとってのメリット

- 車両関連の不正を削減
- 検証済みで信頼できる照会
- 規制遵守
- 手作業による検証を削減
- プロセスの迅速化
- 業務上・法務上の安全性
- 社内システムとの連携
- 大量の照会に最適

## Verifik で車両登録を確認・検証

信頼できるデータで業務を加速し、リスクを減らし、より安全な意思決定を行えます。

👉 [**デモを予約**](https://verifik.co/agendar-sesion/)
