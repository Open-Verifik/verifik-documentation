# スペインの本人確認

> Verifik の KYC API でスペインの個人の本人確認を行います。公式ソースに直接接続し、個人情報を数秒で検証できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/spain-citizen/

Verifik の本人確認 API は、公的な政府データを利用してスペイン市民および居住者を認証します。KYC（Know Your Customer）プロセスの効率化、不正防止、各種規制要件への対応を簡単に実現できるよう設計されています。

ユーザー、従業員、顧客の真の本人性を、迅速・安全・自動的に確認したいビジネス向けに構築しました。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **氏名と文書番号**: *Documento Nacional de Identidad*（DNI）および *Número de Identidad de Extranjero*（NIE）に対応します。
-   **本人一致**: 入力された氏名が文書番号と一致するかを確認します。
-   **有効期限の検証**: 文書の有効期限を検証します。

これらを検証することで、相手が実在し有効な文書を保有していることを確認でき、なりすましや不正のリスクを大幅に低減できます。

## API リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/es/cedula
```

スペイン国民・居住者の本人確認を公式ソースと照合します。**`documentType`**（`DNIES` または `NIE`）、スペースなしの **`documentNumber`** を指定し、`DNIES` および `X`・`Y`・`Z` で始まらない `NIE`（`M` で始まる NIE など）では有効日 **`expirationDate`**（`DD/MM/YYYY`）を指定します。`X`・`Y`・`Z` で始まる `NIE` は **`supportNumber`**（EU 登録証明書は `C` + 数字 8 桁、TIE は `E` + 数字 8 桁）が必須です。**KYC**、**不正防止**、**規制対応オンボーディング**向けです。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前             | 型     | 必須   | 説明                                       |
| ---------------- | ------ | ------ | ------------------------------------------ |
| `documentType`   | string | はい   | 文書タイプ。許可される値: `DNIES`, `NIE`。   |
| `documentNumber` | string | はい   | スペースを含まない文書番号。                 |
| `expirationDate` | string | 条件付き | 有効日（`DD/MM/YYYY` 形式）。`DNIES`、および `X`・`Y`・`Z` で始まらない `NIE`（`M` NIE など）では必須です。`X`・`Y`・`Z` で始まる `NIE` ではこの日付だけでは照会できません。 |
| `supportNumber`  | string | 条件付き | `X`・`Y`・`Z` で始まる `NIE` では必須です。対応形式は `C` + 数字 8 桁（EU 登録証明書）または `E` + 数字 8 桁（居住カード TIE）です。`C` または `E` の後が 1〜7 桁の場合は文字の直後に 0 で埋められ、空白やハイフンは無視されます。 |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

// DNIES または X/Y/Z で始まらない NIE（expirationDate が必須）
const { data } = await axios.get("https://api.verifik.co/v2/es/cedula", {
  params: { documentType: "DNIES", documentNumber: "123456789", expirationDate: "17/07/2024" },
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);

// X/Y/Z で始まる NIE（supportNumber が必須: C + 数字 8 桁 または E + 数字 8 桁）
// params: { documentType: "NIE", documentNumber: "X1234567L", supportNumber: "E25758657" }
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/es/cedula"
headers = {"Content-Type": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
# DNIES または X/Y/Z で始まらない NIE（expirationDate が必須）
params = {"documentType": "DNIES", "documentNumber": "123456789", "expirationDate": "17/07/2024"}
r = requests.get(url, headers=headers, params=params)
print(r.json())

# X/Y/Z で始まる NIE（supportNumber が必須: C + 数字 8 桁 または E + 数字 8 桁）
# params = {"documentType": "NIE", "documentNumber": "X1234567L", "supportNumber": "E25758657"}
```

### レスポンス

#### 200

```json
{
  "data": {
    "documentType": "DNIES",
    "documentNumber": "123456789",
    "fullName": "Juan Pérez",
    "names": ["Juan", "Pérez"]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "ES001"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "supportNumber is required for NIE numbers starting with X, Y or Z. Use C followed by 8 digits for the EU registration certificate, or E followed by 8 digits for the TIE. expirationDate is not accepted as proof for this NIE type."
}
```

```json
{
  "code": "InvalidParameter",
  "message": "supportNumber must be C or E followed by 8 digits (C + 8 digits for the EU registration certificate, E + 8 digits for the TIE)."
}
```

```json
{
  "code": "MissingParameter",
  "message": "expirationDate is required for DNIES"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIES, NIE]"
}
```

### メモ

- `expirationDate` は `DD/MM/YYYY` 形式に従う必要があり、`DNIES` および `X`・`Y`・`Z` で始まらない `NIE`（`M` NIE など）で必須です。
- `X`・`Y`・`Z` で始まる `NIE` は `supportNumber`（EU 登録証明書は `C` + 数字 8 桁、TIE は `E` + 数字 8 桁）が必須です。未指定または形式不正の場合は課金されない `409` を返します。

---

### 一般的なユースケース

-   **フィンテックと銀行**: 口座開設や融資申請の際に本人確認を即時実施します。
-   **EC と配送**: プラットフォーム稼働前にユーザーや配達員を認証します。
-   **HR と採用**: 採用ワークフローの一部として候補者の文書を検証します。
-   **保険と医療**: 保険契約や医療給付の前に本人を確認します。

### 公式ソースと信頼性

スペインの公的な政府ソースと直接接続し、検証済みかつ最新の情報を提供します。
すべての照会は厳格なセキュリティおよび規制基準に基づいて処理されます。

### 主な利点

-   **自動化されたコンプライアンス**: ユーザー体験を損なうことなく KYC チェックを効率化し、不正を防止します。
-   **即時の結果**: 数秒で照会を処理できるため、リアルタイムでのデジタルオンボーディングに最適です。
-   **信頼できるデータ**: 公式記録から直接取得したデータを利用できます。
-   **容易な統合**: REST API または互換 SDK を通じて簡単に接続できます。

### コンプライアンスとセキュリティ

データの安全性を最優先します。Verifik は高度な暗号化（HTTPS / TLS 1.3）と厳格なプライバシー管理基準を採用し、機密性を確保します。
当サービスは可用性を 24 時間 365 日監視しており、チームのアクセスを安全に保つロールベースのアクセス制御を提供します。

### Verifik について

Verifik は、ラテンアメリカおよびヨーロッパ全域における本人確認、コンプライアンス、不正防止のためのリーディングプラットフォームです。
当社の API は KYC、KYB、AML、生体検証プロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイ、アルゼンチン、ブラジル、スペインなどの公式データソースとビジネスを接続します。
