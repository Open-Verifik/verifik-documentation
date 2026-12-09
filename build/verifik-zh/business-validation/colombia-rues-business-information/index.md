# 哥伦比亚 — RUES 完整企业信息 (v3)

> 从 RUES 获取哥伦比亚完整企业档案。GET /v3/co/rues-complete。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/colombia-rues-business-information/

### Endpoint

**GET** `https://api.verifik.co/v3/co/rues-complete`

应用域名：GET https://verifik.app/v3/co/rues-complete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `category` | `string` | Yes | — | RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS 之一。 |
| `documentNumber` | `string` | Yes | — | 企业法定 ID（如 1121329661）。 |
| `documentType` | `string` | Yes | — | 企业证件类型。哥伦比亚使用 NIT。 |

### Example Query

```json
{
  "category": "RM",
  "documentNumber": "1121329661",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "commercialRegistry": {
      "NIT": "1121329661",
      "businessName": "ANUAR DE JESUS HERNANDEZ GARCIA",
      "registrationStatus": "CANCELADA"
    },
    "economicActivities": [],
    "establishmentOwner": []
  },
  "signature": {
    "dateTime": "October 6, 2025 3:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "2VTPR"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Verifik RUES 完整企业核验 API 从哥伦比亚 **RUES**（*Registro Único Empresarial y Social*）获取 **完整** 企业档案，用于 KYB、防欺诈与合规。

## 本接口核验什么？

对接 RUES 官方记录：

- **企业名称与 NIT**
- **完整企业信息**：商业登记、经济活动、分支机构所有人、法定代表人等
- **多类别**：RM、PROP、RUNEOL、RNT、ESAL、RESAL、JUEGOS、EXTRANJERAS
- **信息匹配**：确认 NIT 与企业信息一致并提供完整详情

## API 参考

### 说明

- 本路由 **仅** 支持上表参数。**`municipality`**、**`chamber`**、**`page`** **不是** **`GET /v3/co/rues-complete`** 的有效查询参数。
- 若只需 **摘要**，请使用 **`GET /v3/co/rues`**（[RUES 企业查询 (v3)](/business-validation/colombia-rues-v3)）。
- 完整响应示例（含 RM、PROP、JUEGOS、RNT、ESAL、EXTRANJERAS 等类别）见英文文档 [RUES Complete Business Validation (v3)](https://docs.verifik.co/business-validation/colombia-rues-business-information)。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v3/co/rues-complete
```

- Query params: `category`, `documentNumber`, `documentType`
