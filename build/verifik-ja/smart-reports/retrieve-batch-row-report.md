# Smart Batch 行レポートを取得する

> バッチ行に対して、任意の Verification Score 付きの組み込み構成行レポートモデル（colombia_vehicle）を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/retrieve-batch-row-report/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch の ObjectId。 |
| `rowIndex` | `number` | Yes | — | バッチ内の行の 0 始まりインデックス。 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `score` | `boolean または string` | No | — | true または "1" を渡すと、verificationScore を算出してレスポンスに含めます。 |
| `scoreProfile` | `string` | No | — | スコアリングプロファイル識別子。scoreProfile を指定すると score も有効になります。 Example: `fleet_standard`. |

### Example Path Parameters

```json
{
  "id": "id_123456",
  "rowIndex": "rowIndex_123456"
}
```

### Example Query

```json
{
  "score": true,
  "scoreProfile": "fleet_standard"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "reportType": "colombia_vehicle",
    "meta": {
      "plate": "ABC123",
      "documentType": "CC",
      "documentNumber": "1032386359",
      "vin": "9FB4SRAC2NM123456",
      "batchName": "Colombia Fleet Inspection",
      "rowIndex": 0,
      "generatedAt": "2026-11-24T20:30:00.000Z"
    },
    "summary": {
      "soatVigente": "VIGENTE",
      "soatVencimiento": "2027-03-15",
      "rtmVigente": "SI",
      "rtmVencimiento": "2027-04-01",
      "tieneGravamenes": "NO",
      "blindado": "NO",
      "pazSalvo": "SI",
      "comparendoCount": 0,
      "sinisterCount": 0
    },
    "blocks": {
      "runt_vehicle_by_plate": {
        "featureCode": "colombia_api_vehicle_complete_by_plate",
        "title": "RUNT — Vehículo",
        "status": "ok",
        "sequence": 1,
        "sections": [
          {
            "id": "identity",
            "title": "Identificación",
            "priority": "high"
          }
        ],
        "displayRows": [],
        "tables": []
      }
    },
    "blockOrder": [
      "runt_vehicle_by_plate"
    ],
    "verificationScore": {
      "version": 1,
      "profile": "fleet_standard",
      "profileLabel": "Fleet Standard",
      "score": 0.96,
      "score100": 96,
      "decision": "approve",
      "band": "low_risk",
      "coverage": 1,
      "coveragePercent": 100
    }
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404 (バッチ)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 404 (行)

```json
{
  "message": "batch_row_not_found",
  "code": "NotFound"
}
```

`SmartBatch` の単一行（`rowIndex`）に対する構造化された行レポートモデルを構成します。このエンドポイントは、該当行に保存されたステップ出力に対して Verifik の組み込みレポートコンポーザー（`colombia_vehicle`）を実行し、`score` または `scoreProfile` が渡された場合には任意で `verificationScore` を付与します。

バッチの `BatchConfiguration` が組み込みコンポーザーに一致しない場合、このエンドポイントは `409 Conflict`（`no_report_composer_for_configuration`）を返します。任意のカスタムレポートテンプレートについては、代わりに `POST /v2/smart-reports/run`、`GET /v2/smart-reports/{id}/html`、または `/generate` を使用してください。このエンドポイントを読み取ってもクレジットは消費されません。

### 補足

- このエンドポイントは組み込みの構成行レポート（`colombia_vehicle`）のみを提供します。その他の設定では `409 Conflict`（`no_report_composer_for_configuration`）が返されます。
- 任意の設定でカスタムテンプレート、テーマ付き HTML レンダリング、または PDF ドシエを利用する場合は、`POST /v2/smart-reports/run`、`GET /v2/smart-reports/{id}/html`、または `/generate` を使用してください（[Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)を参照）。
- `score=true`、`score=1`、または `scoreProfile` を指定しない限り、`verificationScore` は省略されます。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch を取得する](/verifik-ja/smart-reports/retrieve-a-smart-batch)
- [Smart Report の PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report
```

- Path params: `id`, `rowIndex`
- Query params: `score`, `scoreProfile`
