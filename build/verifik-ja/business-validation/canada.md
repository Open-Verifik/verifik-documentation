# カナダの法人検証

> Verifik の KYB API を使用してカナダ法人を検証します。公式ソースに直接接続し、企業データを数秒で確認できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/canada/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/company`

カナダの州別商業登記を、business（企業名）とprovince（州コード）で照会します。一致時には事業者番号、ステータス、登記情報、住所などが返ります。KYB、取引先審査、コンプライアンスに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `business` | `string` | Yes | — | 企業名。 Example: `BAI HENG PACKAGING SUPPLIES INC`. |
| `province` | `string` | Yes | — | カナダの州コード。 Example: `ON`. |

### Example Query

```json
{
  "business": "BAI HENG PACKAGING SUPPLIES INC",
  "province": "ON"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "business": "BAI HENG PACKAGING SUPPLIES INC",
    "businessNumber": "783439201",
    "businessType": "ONTARIO BUSINESS CORP.",
    "compayName": "BAI HENG PACKAGING SUPPLIES INC.",
    "province": "ON",
    "regOfficeCity": "Richmond Hill",
    "regOfficeProvince": "Ontario",
    "registryId": "2859292",
    "status": "Active",
    "statusDate": "2021-08-10"
  },
  "signature": {
    "dateTime": "October 10, 2025 4:19 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1J9CJ"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Verifik の法人検証 API は、公的な政府データを利用してカナダ企業を認証します。KYB（Know Your Business）プロセスの効率化、不正防止、各種規制要件への対応を簡単に実現できるよう設計されています。

企業、取引先、ベンダーの正当性を迅速・安全・自動的に確認したいビジネス向けに構築しました。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **企業名およびビジネス番号**: 企業名と州を指定したカナダ商業登記の照会に対応します。
-   **企業情報**: 企業名、ビジネス番号、企業形態、ステータス、登記情報、住所を返します。
-   **企業の一致**: 入力された企業情報が商業登記と一致するかを確認します。

これらを検証することで、取引相手の企業が正当に登記されていることを確認でき、不正リスクの大幅な低減と法令遵守を実現できます。

## API リファレンス

### メモ

- データセットの全フィールドについてはサポートまでお問い合わせください。

---

### 一般的なユースケース

-   **B2B オンボーディング**: 取引先やベンダー登録時に企業を即時検証します。
-   **金融サービス**: 口座開設や取引処理の前に企業を認証します。
-   **コンプライアンスとデューデリジェンス**: KYC/KYB ワークフローの一部として企業情報を検証します。
-   **EC とマーケットプレイス**: 出品を許可する前に企業の正当性を確認します。

### 公式ソースと信頼性

カナダの公的な政府ソースと直接接続し、検証済みかつ最新の情報を提供します。
すべての照会は厳格なセキュリティおよび規制基準に基づいて処理されます。

### 主な利点

-   **自動化されたコンプライアンス**: 取引先体験を損なうことなく KYB チェックを効率化し、不正を防止します。
-   **即時の結果**: 数秒で照会を処理できるため、リアルタイムでの企業オンボーディングに最適です。
-   **信頼できるデータ**: 公式記録から直接取得したデータを利用できます。
-   **容易な統合**: REST API または互換 SDK を通じて簡単に接続できます。

### コンプライアンスとセキュリティ

データの安全性を最優先します。Verifik は高度な暗号化（HTTPS / TLS 1.3）と厳格なプライバシー管理基準を採用し、機密性を確保します。
当サービスは可用性を 24 時間 365 日監視しており、チームのアクセスを安全に保つロールベースのアクセス制御を提供します。

### Verifik について

Verifik は、ラテンアメリカをはじめ世界各地で本人確認、コンプライアンス、不正防止を提供するリーディングプラットフォームです。
当社の API は KYC、KYB、AML、生体検証プロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイ、アルゼンチン、ブラジル、カナダなどの公式データソースとビジネスを接続します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ca/company
```

- Query params: `business`, `province`
