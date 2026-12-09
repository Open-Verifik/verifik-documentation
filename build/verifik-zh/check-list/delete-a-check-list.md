# 删除清单

> 删除你拥有的 Check List，并返回被删除的文档
> Canonical docs: https://docs.verifik.co/verifik-zh/check-list/delete-a-check-list/

### Endpoint

**DELETE** `https://api.verifik.co/v2/check-lists/{id}`

从该客户的集合中移除列表，并返回被删除的文档。此调用之后，对同一 id 的 GET / PUT / DELETE 返回 404。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 创建或列表接口返回的 Check List ObjectId。 |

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
      "co-cedula"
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

删除你拥有的 Check List。API 在 `{ data }` 中返回被删除的文档。无效的 ObjectId、不存在的列表，或其他客户拥有的列表返回 `404`。

删除不会执行查询，也不会消耗积分。使用过相同功能代码的目录历史和 SmartBatch 任务不会被移除。

### Notes

- `200` 响应体是被删除的文档，不是空对象。
- 无效的 ObjectId 和其他客户的列表都返回 `404`（`check_list_not_found`）。
- 删除不消耗积分，也不会取消目录或 SmartBatch 工作。
- 没有“执行清单”接口。见 [Check List](/verifik-zh/check-list) 和 [SmartBatch](/verifik-zh/smart-batch)。

纯文本 Markdown 参考

### Endpoint

```
DELETE https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
