# 创建人员

> 在人脸识别系统中创建新人员
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-person/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons`

使用 1–3 张原始 base64 人脸姿态图像、元数据及可选的集合归属，将新人员注册到 Verifik 的人脸识别索引。

- 支持 1–3 个人脸姿态
- 412 Returns Existing Match

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 人员的全名。 Example: `John Doe`. |
| `images` | `string[]` | Yes | — | 1–3 张原始 base64 人脸图像（不含 `data:` URL 前缀）。多个姿态可提高匹配准确度。 |
| `gender` | `string` | No | — | 性别代码（`M` 或 `F`）。 Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | ISO 8601 日期（`YYYY-MM-DD`）。 Example: `1990-01-15`. |
| `nationality` | `string` | No | — | 国籍或 ISO 国家/地区代码。 Example: `US`. |
| `collections` | `string[]` | No | — | 要将此人员注册到的集合的 `_id` 或 `code` 标识符。 |
| `notes` | `string` | No | — | 可选的自由格式备注。 Example: `VIP customer`. |

### Example Request Body

```json
{
  "name": "John Doe",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "gender": "M",
  "date_of_birth": "1990-01-15",
  "nationality": "US",
  "collections": [
    "<collection_id_or_code>"
  ],
  "notes": "VIP customer"
}
```

### Sample Responses

#### 200 OK

包装在 Verifik 认证信封中的已注册人员对象。

```json
{
  "id": "PR9K1",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": "1990-01-15",
    "nationality": "US",
    "thumbnails": [],
    "collections": [
      "6612a020a55c329bfb3f62e6"
    ],
    "notes": "VIP customer",
    "client": "6158e492dd0767a2b8b3f829",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 412 Already Enrolled

姓名 + date_of_birth 已在集合中注册；返回现有人员及缩略图。

```json
{
  "message": "person_already_set",
  "code": "PreconditionFailed",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "Maria Perez",
    "date_of_birth": "1994-02-07",
    "gender": "F",
    "collections": [
      {
        "_id": "6612a020a55c329bfb3f62e6",
        "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
        "name": "CholloApp"
      }
    ],
    "thumbnails": [
      {
        "id": "thumb-1",
        "thumbnail": "<base64>"
      }
    ]
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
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

- `images` 必须为原始 base64 字符串；载荷过短可能会返回 `412:only_images_in_base64`。
- 返回 `412 person_already_set` 时，`data` 会包含现有人员和 `thumbnails`，以便您直接更新或进行 1:1 验证（也可使用[按姓名查找人员](/verifik-zh/resources/lookup-a-person)）。
- 完整的对象模式请参阅 [Person 对象](/verifik-zh/resources/the-person-object)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/face-recognition/persons
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`name`、`images`（1–3 个原始 base64 字符串）。可选：`gender`、`date_of_birth`、`nationality`、`collections`、`notes`。
