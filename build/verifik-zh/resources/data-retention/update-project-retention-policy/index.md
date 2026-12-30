# 更新项目保留策略

> 配置项目级的数据保留和存储覆盖设置
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/data-retention/update-project-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/projects/{id}/data-retention`

配置项目级的数据保留覆盖设置。保存后，在此项目下进行的注册和验证将遵循这些设置，而非账户默认值。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 项目的唯一标识符 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | — | 覆盖存储模式（store、ephemeral、none） |
| `types` | `object` | No | — | 针对 documentImages、faceImages、ocrExtraction 和 documentLiveness 的细分设置 |
| `webhookHoldHours` | `number` | No | — | Webhook 保留时长（24 至 72 小时） |
| `allowManualDelete` | `boolean` | No | — | 是否为此项目启用手动删除路由 |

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

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/projects/{id}/data-retention
```

- 路径参数：`id`
- 请求体参数：`mode`、`types`、`webhookHoldHours`、`allowManualDelete`
