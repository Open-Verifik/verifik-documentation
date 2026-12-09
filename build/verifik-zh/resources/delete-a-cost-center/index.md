# 停用成本中心

> 停用成本中心，使其不能再分配给新请求。用量历史会保留。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/delete-a-cost-center/

### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

停用一个成本中心。记录不会被删除：active 变为 false，用量历史仍然挂在它上面。新请求不能再使用这个中心。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "西班牙运营",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

纯文本 Markdown 参考

### Endpoint

```
DELETE https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
