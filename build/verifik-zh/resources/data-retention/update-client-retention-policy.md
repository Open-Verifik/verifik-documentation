# 更新账户保留策略

> 为您的整个 Verifik 账户配置默认的数据保留和存储模式
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/data-retention/update-client-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/client-settings/data`

更新 ClientSettings.data 上的账户级数据保留策略。除非明确覆盖，否则所有项目和项目流程都会继承这些设置。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | `storage` | 默认存储模式（store、ephemeral、none） |
| `types` | `object` | No | — | 针对 documentImages、faceImages、ocrExtraction 和 documentLiveness 的细分设置 |
| `webhookHoldHours` | `number` | No | — | Webhook 保留时长（24 至 72 小时） |
| `allowManualDelete` | `boolean` | No | — | 是否启用手动删除路由 |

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

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/client-settings/data
```

- 请求体参数：`mode`、`types`、`webhookHoldHours`、`allowManualDelete`
