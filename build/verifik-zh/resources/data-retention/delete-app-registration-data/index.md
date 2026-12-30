# 删除注册者数据（删除权）

> 根据 GDPR 和 Habeas Data，永久删除注册者的所有 KYC 图像、自拍和个人身份信息
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/data-retention/delete-app-registration-data/

### Endpoint

**DELETE** `https://api.verifik.co/v2/app-registrations/{id}/data`

对单条注册执行删除权（GDPR / Ley 1581）请求。所有关联的证件图像、人脸自拍和个人数据（姓名、日期、证件号码、原始及加密的 OCR）都将从 DigitalOcean Spaces 和 MongoDB 中永久清除。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 应用注册记录的唯一标识符 |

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
    "_id": "6add0c680b29eb28766c82ce",
    "status": "COMPLETED",
    "client": "6266193db77ccc8111730c90",
    "project": "6266193db77ccc8111730c91",
    "retention": {
      "purgedAt": "2026-10-26T22:35:00.000Z",
      "purgeReason": "right_to_erasure"
    }
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "App registration not found",
  "code": "NotFound"
}
```

纯文本 Markdown 参考

### 端点

```
DELETE https://api.verifik.co/v2/app-registrations/{id}/data
```

- 路径参数：`id`
