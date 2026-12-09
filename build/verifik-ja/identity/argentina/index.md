# アルゼンチンの本人確認

> Verifik の KYC API でアルゼンチンの個人の本人確認を行います。公式ソースに直接接続し、個人情報を数秒で検証できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/argentina/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/cedula`

documentType（DNIAR）と documentNumber でアルゼンチン国民の本人確認を行います。公式記録に基づく主要フィールドを返し、KYC や コンプライアンスに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可される値: DNIAR。 |
| `documentNumber` | `string` | Yes | — | 照会する人物の文書番号（スペースなし）。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "DNIAR",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CCAR",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ]
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Invalid Type)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

Verifik の本人確認 API は、公的な政府データを利用してアルゼンチン市民を認証します。KYC（Know Your Customer）プロセスの効率化、不正防止、各種規制要件への対応を簡単に実現できるよう設計されています。

ユーザー、従業員、顧客の真の本人性を、迅速・安全・自動的に確認したいビジネス向けに構築しました。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **氏名と DNI 番号**: *Documento Nacional de Identidad*（DNI）に対応します。
-   **本人一致**: 入力された氏名が DNI 番号と一致するかを確認します。

これらを検証することで、相手が実在し有効な文書を保有していることを確認でき、なりすましや不正のリスクを大幅に低減できます。

## 一般的なユースケース

-   **フィンテック・銀行**: 口座開設や融資申請時に本人を即時検証します。
-   **EC・配送**: 利用者や配送員をアクティブ化する前に認証します。
-   **人事・採用**: 採用フローで候補者の文書を検証します。
-   **保険・ヘルスケア**: 保険発行や給付前に本人を確認します。

## 公式ソースと信頼性

アルゼンチンの公的な政府ソースと直接接続し、検証済みかつ最新の情報を提供します。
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
当社の API は KYC、KYB、AML、生体検証プロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイ、アルゼンチンなどの公式データソースとビジネスを接続します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ar/cedula
```

- Query params: `documentType`, `documentNumber`
