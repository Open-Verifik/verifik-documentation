# 🇨🇱 チリ — 法人検証

> RUT を用いてチリの企業を照会します。法人名、業種、活動内容、認可された業務範囲を公式登記データから取得し、KYB やベンダーデューデリジェンスに活用できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/chilean/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/company`

RUT を用いてチリの企業を照会します。法人名、業種、活動内容、認可された業務範囲を公式登記データから取得し、KYB やベンダーデューデリジェンスに活用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可される値: RUT。 |
| `documentNumber` | `string` | Yes | — | 照会対象の企業の RUT。元のドキュメントで定められているとおり、ドットとハイフンを付けて指定します。 Example: `33516727409`. |

### Example Query

```json
{
  "documentType": "RUT",
  "documentNumber": "212957739"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "activities": "Contribuyente presenta Inicio de Actividades: SI",
    "currentEconomicActivities": [
      {
        "activity": "ELABORACION DE PRODUCTOS DE PANADERIA Y PASTELERIA",
        "code": "107100",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      },
      {
        "activity": "VENTA AL POR MENOR DE ALIMENTOS EN COMERCIOS ESPECIALIZADOS (ALMACENES",
        "code": "472101",
        "category": "Primera",
        "affectIVA": "Si",
        "date": "05-09-2014"
      }
    ],
    "documentNumber": "76409396",
    "documentType": "RUT",
    "fullRUT": "76409396-8",
    "name": "PANADERIA R&M SPA",
    "stampedDocuments": [],
    "startDate": "05-09-2014"
  },
  "signature": {
    "dateTime": "September 4, 2023 3:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "azbnj"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No existe contribuyente asociado a la CUIT ingresada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

#### 409 - バリデーション

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [RUT]"
}
```

Verifik の法人検証 API は、公的な政府データを利用してチリの企業を認証します。KYB（Know Your Business）プロセスの効率化、不正防止、各種規制要件への対応を簡単に実現できるよう設計されています。

企業、取引先、ベンダーの正当性を迅速・安全・自動的に確認したいビジネス向けに構築しました。

本サービスでは、文書タイプと文書番号を指定することで、チリ企業に関する情報を取得できます。レスポンスには企業名、業種カテゴリー、サブカテゴリー、活動内容が含まれます。さらに、その企業が認可されている業務一覧も提供します。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **企業名と RUT 番号**: *Rol Único Tributario*（RUT）に対応します。
-   **企業情報**: 企業名、経済活動、業種カテゴリー、認可情報を返します。
-   **経済活動**: コード、カテゴリー、IVA 課税対象の有無、日付を含む詳細な経済活動情報を提供します。
-   **企業の一致**: 入力された企業情報が RUT 番号と一致するかを確認します。

これらを検証することで、取引相手の企業が正当に登記されていることを確認でき、不正リスクの大幅な低減と法令遵守を実現できます。

## 一般的なユースケース

-   **B2B オンボーディング**: 取引先やベンダー登録時に企業を即時検証します。
-   **金融サービス**: 口座開設や取引処理の前に企業を認証します。
-   **コンプライアンスとデューデリジェンス**: KYC/KYB ワークフローの一部として企業情報を検証します。
-   **EC とマーケットプレイス**: 出品を許可する前に企業の正当性を確認します。

## 公式ソースと信頼性

チリの公的な政府ソースと直接接続し、検証済みかつ最新の情報を提供します。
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
GET https://api.verifik.co/v2/cl/company
```

- Query params: `documentType`, `documentNumber`
