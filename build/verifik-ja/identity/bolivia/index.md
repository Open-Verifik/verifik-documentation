# ボリビアの本人確認

> Verifik の KYC API でボリビアの個人の本人確認を行います。公式ソースに直接接続し、個人情報を数秒で検証できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/bolivia/

Verifik の本人確認 API は、公的な政府データを利用してボリビア市民を認証します。KYC（Know Your Customer）プロセスの効率化、不正防止、各種規制要件への対応を簡単に実現できるよう設計されています。

ユーザー、従業員、顧客の真の本人性を、迅速・安全・自動的に確認したいビジネス向けに構築しました。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **氏名と CI 番号**: *Cédula de Identidad*（CI）に対応します。
-   **本人一致**: 入力された氏名が CI 番号と一致するかを確認します。
-   **生年月日**: 公式記録と生年月日が一致するかを確認します。

これらを検証することで、相手が実在し有効な文書を保有していることを確認でき、なりすましや不正のリスクを大幅に低減できます。

## API リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/bo/cedula
```

**`documentType`**（`CI`）、**`documentNumber`**、**`dateOfBirth`**（`DD/MM/YYYY`）でボリビア国民の本人確認を行います。公式記録に基づく主要フィールドを返し、**KYC** や **コンプライアンス**に利用できます。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前             | 型     | 必須 | 説明                                       |
| ---------------- | ------ | ---- | ------------------------------------------ |
| `documentType`   | string | はい | 文書タイプ。許可される値: `CI`。            |
| `documentNumber` | string | はい | CI の文書番号。                           |
| `dateOfBirth`    | string | はい | 生年月日。形式: `DD/MM/YYYY`。            |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/bo/cedula", {
  params: { documentType: "CI", documentNumber: "123456789", dateOfBirth: "15/03/1990" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/bo/cedula"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CI", "documentNumber": "123456789", "dateOfBirth": "15/03/1990"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス

#### 200

```json
{
  "data": {
    "documentType": "CI",
    "documentNumber": "123456789",
    "firstName": "María",
    "lastName": "González",
    "fullName": "María González",
    "dateOfBirth": "1990-03-15"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "BO001"
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
}
```

### 注意事項

- 生年月日は必須で、CI の記録と一致する必要があります。

---

## 一般的なユースケース

-   **フィンテック・銀行**: 口座開設や融資申請時に本人を即時検証します。
-   **EC・配送**: 利用者や配送員をアクティブ化する前に認証します。
-   **人事・採用**: 採用フローで候補者の文書を検証します。
-   **保険・ヘルスケア**: 保険発行や給付前に本人を確認します。

## 公式ソースと信頼性

ボリビアの公的な政府ソースと直接接続し、検証済みかつ最新の情報を提供します。
すべての照会は厳格なセキュリティおよび規制基準に基づいて処理されます。

## 主な利点

-   **自動化されたコンプライアンス**: ユーザー体験を損なわず KYC チェックを効率化し、不正を防止します。
-   **即時の結果**: 数秒で照会を処理できるため、リアルタイムのデジタルオンボーディングに最適です。
-   **信頼できるデータ**: 公式記録から直接取得したデータを利用できます。
-   **容易な統合**: REST API または互換 SDK を通じて簡単に接続できます。

## コンプライアンスとセキュリティ

データの安全性を最優先します。Verifik は高度な暗号化（HTTPS / TLS 1.3）と厳格なプライバシー管理基準を採用し、機密性を確保します。
当サービスは可用性を 24 時間 365 日監視しており、チームのアクセスを安全に保つロールベースのアクセス制御を提供します。

## Verifik について

Verifik は、ラテンアメリカ全域における本人確認、コンプライアンス、不正防止のためのリーディングプラットフォームです。
当社の API は KYC、KYB、AML、生体検証プロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイ、アルゼンチン、ブラジル、ボリビアなどの公式データソースとビジネスを接続します。
