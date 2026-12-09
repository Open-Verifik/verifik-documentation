# Smart Batch のコストを見積もる

> バッチ実行前にステップごとのクレジットコスト、保留行数、利用可能残高、不足分を事前確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/estimate-smart-batch-cost/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/estimate`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}/estimate）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 見積もり対象の SmartBatch ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "itemCount": 25,
    "creditsPerItem": 0.12,
    "totalCredits": 3,
    "breakdown": [
      {
        "sequence": 1,
        "featureCode": "co-cedula",
        "price": 0.04,
        "total": 1
      },
      {
        "sequence": 2,
        "featureCode": "co-procuraduria",
        "price": 0.08,
        "total": 2
      }
    ],
    "pendingRows": 25,
    "totalRows": 25,
    "availableCredits": 10.5,
    "sufficientCredits": true,
    "shortfall": 0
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

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "batch_configuration_has_no_steps",
  "code": "Conflict"
}
```

`SmartBatch` 上に残っている終了状態ではないすべての行について、実行前のクレジット見積もりを計算します。レスポンスでは、バッチの `BatchConfiguration` で有効になっているステップごとの内訳を示し、予測コストとクライアントアカウントの利用可能クレジット残高を比較します。

このエンドポイントを呼び出してもカタログ照会は実行されず、クレジットも一切消費されません。

### 補足

- `itemCount` と `pendingRows` には、まだ終了状態の行ステータス（`completed`、`failed`、または `partial`）になっていない行のみが反映されます。
- `availableCredits` はクライアントアカウントの `credits` と `extraCredits` を合算した値です。`sufficientCredits` が `false` の場合、`shortfall` は追加で必要なクレジット数を示します。
- ステップごとの価格計算では、該当する場合にクライアントアカウントの `ClientFeature` スナップショット価格が使用されます。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)
- [Smart Batch の進捗を取得する](/verifik-ja/smart-reports/get-smart-batch-progress)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/estimate
```

- Path params: `id`
