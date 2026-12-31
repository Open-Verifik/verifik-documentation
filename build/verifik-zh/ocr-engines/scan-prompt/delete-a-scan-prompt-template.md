# 删除 Scan Prompt 模板

> 删除 Scan Prompt 模板
> Canonical docs: https://docs.verifik.co/verifik-zh/ocr-engines/scan-prompt/delete-a-scan-prompt-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

永久删除客户拥有的 Scan Prompt 模板。客户端令牌无法删除系统模板。

- 永久删除
- 系统模板受保护

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的模板的唯一 ObjectId。 Example: `template_id_123`. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Sample Responses

#### 200 OK

已删除模板的确认信息。

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Custom CC Template",
    "deleted": true
  }
}
```

#### 403 Forbidden

尝试删除系统模板。

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot delete system templates"
}
```

#### 404 Not Found

未找到模板。

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## 功能

- **模板删除**：永久删除模板
- **访问控制**：客户只能删除自己的模板
- **系统模板保护**：客户端无法删除系统模板
- **安全删除**：删除前核实模板所有权

纯文本 Markdown 参考

### 端点

```
DELETE https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- 标头：`Accept: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。
