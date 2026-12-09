# 获取清单

> 按 id 获取客户账号上的一份 Check List
> Canonical docs: https://docs.verifik.co/verifik-zh/check-list/retrieve-a-check-list/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists/{id}`

返回已保存的列表：name、countries、domains、featureCodes 和 status。用这些代码调用对应的 SmartCheck / 目录 URL。此路径上没有执行清单的操作。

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
      "people",
      "vehicles"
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

按 id 加载一份 Check List。该列表必须属于 JWT 上的客户。无效的 ObjectId、不存在的列表，或其他客户拥有的列表返回 `404`。

此调用不会执行查询，也不会消耗积分。使用文档上的 `featureCodes` 自行调用各目录 API。

### Notes

- 无效的 ObjectId 和其他客户的列表都返回 `404`（`check_list_not_found`）。
- 响应不包含托管的恢复 URL 或批次 URL。Check List 只存储组合。
- 要修改字段，使用 [更新清单](/verifik-zh/check-list/update-a-check-list)。要删除，使用 [删除清单](/verifik-zh/check-list/delete-a-check-list)。
- 执行 `featureCodes` 中的某个代码是普通的目录调用，并在该调用上扣除积分。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/check-lists/{id}
```

- Path params: `id`
