# 核验人脸（与已注册人员 1:1 比对）

> 按 ID 将探测人脸图像与特定的已注册人员进行匹配
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/verify-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/verify`

验证一张或多张探测人脸图像是否与通过 MongoDB _id 指定的已注册人员匹配，达到 min_score 时返回已注册的资料和相似度分数。

- 与已注册人员 ID 进行 1:1 比对
- 可选的集合范围

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要验证的已注册人员的 MongoDB `_id`。 Example: `68defec6a9a7b4933d5652f3`. |
| `images` | `string[]` | Yes | — | 对象的原始 base64 人脸图像。 |
| `min_score` | `number` | Yes | — | 匹配阈值（`0.5`–`1.0`）。 Example: `0.75`. |
| `search_mode` | `string` | Yes | — | 引擎模式（`FAST` 或 `ACCURATE`）。 Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | 当人员属于多个集合时，可选的集合范围。 |

### Example Request Body

```json
{
  "id": "68defec6a9a7b4933d5652f3",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "min_score": 0.75,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

已验证的注册人员资料和相似度分数。

```json
{
  "id": "9DVKW",
  "data": {
    "match": {
      "id": "68defec6a9a7b4933d5652f3",
      "name": "Jane Doe",
      "score": 0.9132,
      "gender": "F",
      "date_of_birth": "1990-01-15",
      "thumbnails": [
        {
          "id": "thumb-uuid",
          "thumbnail": "<base64>"
        }
      ],
      "collections": []
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 9, 2026 12:12 AM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"min_score\" is required",
  "code": "MissingParameter"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## 说明

- 与[人脸搜索（1:N）](/verifik-zh/biometrics/search)不同，当您已知道要比对的已注册人员 `id` 时，请使用此接口。
- 如需在没有已注册 `id` 的情况下比对任意两组图像，请使用[人脸比对](/verifik-zh/biometrics/compare)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/verify
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`id`、`images`、`min_score`（`0.5`–`1.0`）、`search_mode`。可选：`collection_id`。
