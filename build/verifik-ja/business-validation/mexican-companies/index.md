# メキシコの法人検証

> Verifik の KYB API を使用してメキシコ企業を検証します。公式ソースに直接接続し、企業データを数秒で確認できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/mexican-companies/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/company`

本エンドポイントでは、メキシコの法人を FME（*Folio Mercantil Electrónico*）識別子で照会します。documentType=FME と documentNumber を指定して GET リクエストを送信すると、政府の商業登記ソースから法人名や所在都市などの公式登録情報を取得できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可される値: FME。 |
| `documentNumber` | `string` | Yes | — | FME 識別子（例: N-2021007002）。 |

### Example Query

```json
{
  "documentType": "FME",
  "documentNumber": "N-2021007002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "business": "AMASIJO INSUMOS",
    "city": "CHIHUAHUA",
    "detail": {
      "acts": [
        {
          "act": "Constitución de Sociedad por Acciones Simplificada",
          "documentNumber": "",
          "entryDate": "09/02/2021",
          "modality": "Inscripción vía web inmediata",
          "nci": "202100022232",
          "preCodedForm": "M47 - Constitución de Sociedad por Acciones Simplificada",
          "registrationDate": "09/02/2021"
        }
      ],
      "businessLine": "",
      "companyDuration": "INDEFINIDA",
      "corporatePurpose": "Comercio al por mayor de pan y pasteles y otros productos de panadería",
      "curp": "",
      "federalEntity": "Chihuahua",
      "fme": "N-2021007002",
      "fmeStatus": "Open",
      "legalName": "AMASIJO INSUMOS",
      "legalRegime": "Sociedad por Acciones Simplificada",
      "mainPartner": "LYDIA ESPARZA VARELA",
      "municipality": "Chihuahua",
      "nationality": "Mexican",
      "personType": "Legal entity",
      "registrationBackground": "",
      "registrationDate": "09/02/2021",
      "registrationOffice": "Chihuahua",
      "rfc": "",
      "socialAddress": "COLEGIO SAN MARCOS  1631,  , MISIONES UNIVERSIDAD, CHIHUAHUA, C. P. 31124"
    },
    "documentNumber": "N-2021007002",
    "documentType": "FME"
  },
  "signature": {
    "dateTime": "June 2, 2026 5:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "DG5PL"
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
  "message": "documentType must be one of: [FME]"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

Verifik の法人検証 API は、公的な政府データを利用してメキシコの企業を認証します。KYB（Know Your Business）プロセスの効率化、不正防止、各種規制要件への対応を簡単に実現できるよう設計されています。

企業、取引先、ベンダーの正当性を迅速・安全・自動的に確認したいビジネス向けに構築しました。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **企業名と FME 番号**: *Folio Mercantil Electrónico*（FME）に対応します。
-   **企業情報**: 企業名、所在都市、登記情報を返します。
-   **企業の一致**: 入力された企業情報が FME 番号と一致するかを確認します。

これらを検証することで、取引相手の企業が正当に登記されていることを確認でき、不正リスクの大幅な低減と法令遵守を実現できます。

## API リファレンス

### 注意事項

- `documentNumber` は既存の FME レコードに一致する必要があります。

---

## 一般的なユースケース

-   **B2B オンボーディング**: 取引先やベンダー登録時に企業を即時検証します。
-   **金融サービス**: 口座開設や取引処理の前に企業を認証します。
-   **コンプライアンスとデューデリジェンス**: KYC/KYB ワークフローの一部として企業情報を検証します。
-   **EC とマーケットプレイス**: 出品を許可する前に企業の正当性を確認します。

## 公式ソースと信頼性

メキシコの公的な政府ソースと直接接続し、検証済みかつ最新の情報を提供します。
すべての照会は厳格なセキュリティおよび規制基準に基づいて処理されます。

## 主な利点

-   **自動化されたコンプライアンス**: 取引先体験を損なうことなく KYB チェックを効率化し、不正を防止します。
-   **即時の結果**: 数秒で照会を処理できるため、リアルタイムでの企業オンボーディングに最適です。
-   **信頼できるデータ**: 公式記録から直接取得したデータを利用できます。
-   **容易な統合**: REST API または互換 SDK を通じて簡単に接続できます。

## コンプライアンスとセキュリティ

データの安全性を最優先します。Verifik は高度な暗号化（HTTPS / TLS 1.3）と厳格なプライバシー管理基準を採用し、機密性を確保します。
当サービスは可用性を 24 時間 365 日監視しており、チームのアクセスを安全に保つロールベースのアクセス制御を提供します。

## Verifik について

Verifik は、ラテンアメリカ全域における本人確認、コンプライアンス、不正防止のためのリーディングプラットフォームです。
当社の API は KYC、KYB、AML、生体検証プロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイ、アルゼンチン、ブラジルなどの公式データソースとビジネスを接続します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/mx/company
```

- Query params: `documentType`, `documentNumber`
