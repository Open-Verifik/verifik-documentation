# プロジェクトの保持ポリシーの更新

> プロジェクト固有のデータ保持・保存の上書き設定を構成します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/data-retention/update-project-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/projects/{id}/data-retention`

プロジェクト単位でデータ保持の上書き設定を行います。保存すると、このプロジェクトで行われる登録と検証には、アカウントのデフォルトではなくこの設定が適用されます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | プロジェクトの一意の識別子 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | — | 上書きする保存モード（store、ephemeral、none） |
| `types` | `object` | No | — | documentImages、faceImages、ocrExtraction、documentLiveness の詳細設定 |
| `webhookHoldHours` | `number` | No | — | Webhook 用の保持時間（24～72 時間） |
| `allowManualDelete` | `boolean` | No | — | このプロジェクトで手動消去ルートが有効かどうか |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "mode": "ephemeral",
    "types": {
      "documentImages": {
        "mode": "ephemeral",
        "retentionHours": null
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

#### 403

```json
{
  "message": "Cannot loosen account-level compliance retention policy",
  "code": "Forbidden"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/projects/{id}/data-retention
```

- パスパラメータ: `id`
- 本文パラメータ: `mode`、`types`、`webhookHoldHours`、`allowManualDelete`
