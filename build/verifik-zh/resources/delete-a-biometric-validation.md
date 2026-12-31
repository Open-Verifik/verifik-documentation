# 删除生物识别验证

> 通过 DELETE /v2/biometric-validations/{id} 永久删除生物识别验证记录，并解除其与 App Registration 和 Person 的关联。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/delete-a-biometric-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/biometric-validations/{id}`

永久删除与应用注册关联的生物识别验证，并彻底解除 biometricValidation 和 person 两个引用，以便用户重新注册或被清除。

- 永久删除，不可恢复
- 解除与 AppRegistration 和 Person 的关联

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的应用注册/生物识别验证的 24 位十六进制 ObjectId。 Example: `674de8df21c72be3cc42b8a7`. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200 OK

生物识别验证已删除，并已解除与应用注册的关联。

```json
{
  "data": {
    "deleted": true,
    "_id": "674de8df21c72be3cc42b8a7"
  }
}
```

#### 403 Forbidden

令牌缺少必需的 `appRegistrationId` 声明或删除权限。

```json
{
  "code": "Forbidden",
  "message": "access_denied"
}
```

#### 404 Not Found

未找到关联的应用注册或生物识别验证。

```json
{
  "code": "NotFound",
  "message": "appRegistration_not_found"
}
```

> **WARNING: 永久性操作**
删除生物识别验证会永久移除该生物识别记录，并清除关联 `AppRegistration` 上的 `biometricValidation` 链接。

纯文本 Markdown 参考

### Endpoint

```
DELETE https://api.verifik.co/v2/biometric-validations/{id}
```

- 标头：`Accept: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。
