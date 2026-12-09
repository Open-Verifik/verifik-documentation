# 按姓名查找人员

> 按姓名和可选出生日期查找人员记录（Mongo 元数据，不是 1:N 人脸搜索）
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/lookup-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/lookup`

按姓名（必填）和可选的出生日期查找已为你的客户存储的人员。当创建返回 412 person_already_set，或在注册前需要拿到人员 _id 和集合 code 且不想做 1:N 人脸搜索时使用。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 部分或完整姓名（去掉数字后至少 3 个字符）。不区分大小写的 contains。 Example: `Maria Perez`. |
| `dateofbirth` | `string` | No | — | YYYY-MM-DD。传入后只匹配该日。 |
| `page` | `number` | No | `1` | 页码（默认：1）。 |
| `limit` | `number` | No | `20` | 每页条数（默认：20，最大：100）。 |

### Example Query

```json
{
  "name": "Maria Perez",
  "date_of_birth": "1994-02-07",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "693c646dfd68b59e4e8d1d58",
      "name": "Maria Perez",
      "date_of_birth": "1994-02-07",
      "gender": "F",
      "thumbnails": [
        {
          "id": "thumb-1",
          "thumbnail": "<base64>"
        }
      ],
      "collections": [
        {
          "_id": "6612a020a55c329bfb3f62e6",
          "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
          "name": "CholloApp"
        }
      ]
    }
  ],
  "total": 1
}
```

#### 409

```json
{
  "message": "name is required",
  "code": "MissingParameter"
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

### Notes

- 已知部分姓名和可选出生日期时，优先用此接口（或 `412 person_already_set` 的 `data`），而不是 1:N 搜索。两者都包含 `thumbnails`，便于把已注册的脸和新拍摄并排展示。
- 仅名字即可（`name=Maria`）。同名很多时再加 `date_of_birth`。
- `POST /v2/face-recognition/persons` 的唯一性也是集合内的 **姓名 + 出生日期**，不是人脸相似度。
- `collections[].code` 才是人脸搜索期望的 `collection_id`。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

- Query params: `name`, `dateofbirth`, `page`, `limit`
