# 获取证件活体检测验证

> 通过 ID 获取单条已存储的证件活体检测验证，限定在租户范围内，并提供限时预签名图像 URL。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/retrieve-a-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness/{id}`

获取您已认证客户端（或活动的 onboarding AppRegistration）所拥有的单条已存储证件活体检测验证。如果创建时使用了 saveImage: true 且图像根据您的数据保留策略仍被保留，imageUrl 会自动以限时预签名 URL 的形式返回。

- 免费读取调用（0 额度）
- 租户级别隔离

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 证件活体检测记录的 24 位十六进制 MongoDB ObjectId。格式错误的 ID 会返回 `400:invalid_id`。 Example: `69001b0d3440483cbaae2d68`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | 要展开的关联对象（可选：`client`、`appRegistration`）。 Values: `client`, `appRegistration`. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

已存储的证件活体检测验证；如图像仍被保留，则附预签名 imageUrl。

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "imageUrl": "https://storage.verifik.co/document-liveness/69001b0d3440483cbaae2d68.jpg?X-Amz-Signature=...",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": null,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

ObjectId 参数格式错误。

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 404 Not Found

未找到记录，或记录属于其他租户。

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **INFO: 租户隔离**
请求严格限定于已认证客户端（或流程的 `appRegistration`）。查询属于其他租户的记录 ID 会返回 `404 Not Found`。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/document-liveness/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（24 位十六进制 ObjectId，必填）
- 查询参数：`populates[]`（`client`、`appRegistration`）
