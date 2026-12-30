# 获取保留策略

> 解析账户或项目当前实际生效的数据保留策略
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/data-retention/retrieve-data-retention-policy/

### Endpoint

**GET** `https://api.verifik.co/v2/data-retention/policy`

解析已认证客户端的分层数据保留策略，可选择应用项目和项目流程级的覆盖设置。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `projectId` | `string` | No | — | 用于解析项目级保留覆盖设置的项目 ID（可选） Example: `6266193db77ccc8111730c90`. |
| `projectFlowId` | `string` | No | — | 用于解析流程级保留覆盖设置的项目流程 ID（可选） |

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

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/data-retention/policy
```

- 查询参数：`projectId`、`projectFlowId`
