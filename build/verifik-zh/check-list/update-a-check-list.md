# 更新清单

> 更新一份 Check List。未发送的字段保持原值
> Canonical docs: https://docs.verifik.co/verifik-zh/check-list/update-a-check-list/

### Endpoint

**PUT** `https://api.verifik.co/v2/check-lists/{id}`

返回更新后的列表。当用户添加或移除服务（featureCodes）、更改名称或设置 status 时使用此接口。无效的 id 和其他客户的列表返回 404。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 创建或列表接口返回的 Check List ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 显示名称。去首尾空格，1–150 个字符。 |
| `countries` | `string[]` | No | — | 国家名称。发送时会替换已存储的列表。 |
| `domains` | `string[]` | No | — | people、vehicles 和/或 businesses。发送时会替换已存储的列表。 |
| `featureCodes` | `string[]` | No | — | AppFeature code 值。发送时会替换已存储的列表。 |
| `status` | `string` | No | — | draft 或 active。仅整理标签。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "featureCodes": [
    "co-cedula",
    "cl-rut"
  ],
  "domains": [
    "people"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6aa224c87034a338385c28c0",
    "client": "507f1f77bcf86cd799439013",
    "name": "KYC Colombia",
    "countries": [
      "Colombia",
      "Chile"
    ],
    "domains": [
      "people"
    ],
    "featureCodes": [
      "co-cedula",
      "cl-rut"
    ],
    "status": "draft",
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:33:00.000Z"
  }
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "check_list_not_found",
  "code": "check_list_not_found"
}
```

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "ValidationError"
}
```

#### 409 invalid feature

```json
{
  "message": "check_list_invalid_feature",
  "code": "check_list_invalid_feature"
}
```

更新你拥有的 Check List。只发送要更改的字段。未发送的字段保持原值。合并后的文档会重新校验，因此合并后 `name` 仍必须存在。

保存更改不会执行查询，也不会消耗积分。在 Smart-Agent 中，创建后国家会被锁定 — 此 API 仍接受你发送的新 `countries` 数组。

### Notes

- 未发送的字段保持原值。发送 `featureCodes` 会替换整个数组 — 不会对代码做补丁合并。
- 合并后，Joi 仍要求 `name`。清空名称会以 `ValidationError` 失败。
- 未知的 `featureCodes` 返回 `409`（`check_list_invalid_feature`）。
- 功能所属国家不在合并后的 `countries` 中时返回 `409`（`check_list_feature_country_mismatch`），除非该功能是全球范围或 `countries` 为空。
- 更新不消耗积分。执行已保存的代码是目录调用。SmartBatch 是另一套产品。
- 产品说明：[Check List](/verifik-zh/check-list)。

纯文本 Markdown 参考

### Endpoint

```
PUT https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
- Body params: `name`, `countries`, `domains`, `featureCodes`, `status`
