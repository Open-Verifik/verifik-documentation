# 更新人员

> 更新人脸识别系统中现有的人员记录
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/persons/update-a-person/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/persons/{id}`

通过 MongoDB _id 对现有已注册人员进行部分更新。只需发送您要更改的字段；发送 images 会替换整组已注册的人脸。

- 支持部分更新
- images[] 会替换已注册的姿态

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 人员的 MongoDB `_id`。 Example: `person_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 全名（服务器端可能会去除数字）。 Example: `John Doe Updated`. |
| `images` | `string[]` | No | — | 1–3 张原始 base64 人脸图像。会用这组图像**替换**所有已注册的人脸（而非追加）。 |
| `gender` | `string` | No | — | 性别代码（`M` 或 `F`）。 Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | ISO 8601 日期（`YYYY-MM-DD`）。 Example: `1990-01-15`. |
| `nationality` | `string` | No | — | 国籍或国家/地区代码。 Example: `US`. |
| `collections` | `string[]` | No | — | 要与该人员关联的集合 ID。 |
| `notes` | `string` | No | — | 自由格式备注。 Example: `Updated VIP customer`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Example Request Body

```json
{
  "name": "John Doe Updated",
  "gender": "M",
  "notes": "Updated VIP customer"
}
```

### Sample Responses

#### 200 OK

更新后的人员对象。

```json
{
  "id": "PU4R2",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe Updated",
    "gender": "M",
    "date_of_birth": {
      "year": 1990,
      "month": 1,
      "day": 15
    },
    "nationality": "US",
    "collections": [
      "collection_123456789"
    ],
    "notes": "Updated VIP customer",
    "status": "active",
    "updatedAt": "2024-01-16T14:20:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
}
```

## 说明

- 支持部分更新：省略的字段将保持不变。
- 发送 `images` 会**替换**所有已注册的姿态图像；如果想同时保留，请将现有图像与新图像一并发送。

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/face-recognition/persons/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。可选请求体：`name`、`images`、`gender`、`date_of_birth`、`nationality`、`collections`、`notes`。
