# パラグアイの本人確認

> Verifik の KYC API でパラグアイの個人の本人確認を行います。公式ソースに直接接続し、個人情報を数秒で検証できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/paraguay/

Verifik の本人確認 API は、公的な政府データを利用してパラグアイ市民を認証します。KYC（Know Your Customer）プロセスの効率化、不正防止、各種規制要件への対応を簡単に実現できるよう設計されています。

ユーザー、従業員、顧客の真の本人性を、迅速・安全・自動的に確認したいビジネス向けに構築しました。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **氏名と CIC 番号**: *Cédula de Identidad Civil*（CIC）に対応します。
-   **本人一致**: 入力された氏名が CIC 番号と一致するかを確認します。

これらを検証することで、相手が実在し有効な文書を保有していることを確認でき、なりすましや不正のリスクを大幅に低減できます。

## API リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/py/cic
```

**`documentNumber`**（CIC の文書番号）でパラグアイ国民の本人確認を行います。公式記録に基づく主要フィールドを返し、**KYC** や **コンプライアンス**に利用できます。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前             | 型     | 必須 | 説明              |
| ---------------- | ------ | ---- | ----------------- |
| `documentNumber` | string | はい | CIC の文書番号。   |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/py/cic", {
  params: { documentNumber: "1234567" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/py/cic"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentNumber": "1234567"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス

#### 200

```json
{
  "data": {
    "documentNumber": "1234567",
    "firstName": "Fernando",
    "lastName": "Silva",
    "fullName": "Fernando Silva"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "PY001"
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

- CIC は区切り文字を含めずに入力してください。

---

## 一般的なユースケース

-   **フィンテックと銀行**: 口座開設や融資申請の際に本人確認を即時実施します。
-   **EC と配送**: プラットフォーム稼働前にユーザーや配達員を認証します。
-   **HR と採用**: 採用ワークフローの一部として候補者の文書を検証します。
-   **保険と医療**: 保険契約や医療給付の前に本人を確認します。

## 公式ソースと信頼性

パラグアイの公的な政府ソースと直接接続し、検証済みかつ最新の情報を提供します。
すべての照会は厳格なセキュリティおよび規制基準に基づいて処理されます。

## 主な利点

-   **自動化されたコンプライアンス**: ユーザー体験を損なうことなく KYC チェックを効率化し、不正を防止します。
-   **即時の結果**: 数秒で照会を処理できるため、リアルタイムでのデジタルオンボーディングに最適です。
-   **信頼できるデータ**: 公式記録から直接取得したデータを利用できます。
-   **容易な統合**: REST API または互換 SDK を通じて簡単に接続できます。

## コンプライアンスとセキュリティ

データの安全性を最優先します。Verifik は高度な暗号化（HTTPS / TLS 1.3）と厳格なプライバシー管理基準を採用し、機密性を確保します。
当サービスは可用性を 24 時間 365 日監視しており、チームのアクセスを安全に保つロールベースのアクセス制御を提供します。

## Verifik について

Verifik は、ラテンアメリカ全域における本人確認、コンプライアンス、不正防止のためのリーディングプラットフォームです。
当社の API は KYC、KYB、AML、生体検証プロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイ、アルゼンチン、ブラジル、パラグアイなどの公式データソースとビジネスを接続します。
