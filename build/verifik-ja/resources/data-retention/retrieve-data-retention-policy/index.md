# 保持ポリシーの取得

> アカウントまたはプロジェクトで実際に有効なデータ保持ポリシーを確認します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/data-retention/retrieve-data-retention-policy/

### Endpoint

**GET** `https://api.verifik.co/v2/data-retention/policy`

認証済みクライアントの階層的なデータ保持ポリシーを確認します。任意で、プロジェクトおよびプロジェクトフロー単位の上書き設定も反映できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `projectId` | `string` | No | — | プロジェクト固有の保持設定の上書きを確認するためのプロジェクト ID（任意） Example: `6266193db77ccc8111730c90`. |
| `projectFlowId` | `string` | No | — | フロー固有の保持設定の上書きを確認するためのプロジェクトフロー ID（任意） |

### Example Query

```json
{
  "projectId": "6266193db77ccc8111730c90"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "mode": "store",
    "types": {
      "documentImages": {
        "mode": "store",
        "retentionHours": 720
      },
      "faceImages": {
        "mode": "ephemeral",
        "retentionHours": null
      },
      "ocrExtraction": {
        "mode": "store",
        "retentionHours": null
      },
      "documentLiveness": {
        "mode": "none",
        "retentionHours": null
      }
    },
    "webhookHoldHours": 24,
    "allowManualDelete": true
  }
}
```

#### 401

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/data-retention/policy
```

- クエリパラメータ: `projectId`、`projectFlowId`
