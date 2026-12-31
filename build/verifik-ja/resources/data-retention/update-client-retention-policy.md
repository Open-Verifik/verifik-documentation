# アカウントの保持ポリシーの更新

> Verifik アカウント全体のデフォルトのデータ保持・保存モードを設定します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/data-retention/update-client-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/client-settings/data`

ClientSettings.data にあるアカウント全体のデータ保持ポリシーを更新します。明示的に上書きしない限り、すべてのプロジェクトとプロジェクトフローがこの設定を継承します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | `storage` | 既定の保存モード（store、ephemeral、none） |
| `types` | `object` | No | — | documentImages、faceImages、ocrExtraction、documentLiveness の詳細設定 |
| `webhookHoldHours` | `number` | No | — | Webhook 用の保持時間（24～72 時間） |
| `allowManualDelete` | `boolean` | No | — | 手動消去ルートが有効かどうか |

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

#### 400

```json
{
  "message": "Invalid webhook hold: must be between 24 and 72 hours",
  "code": "BadRequest"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/client-settings/data
```

- 本文パラメータ: `mode`、`types`、`webhookHoldHours`、`allowManualDelete`
