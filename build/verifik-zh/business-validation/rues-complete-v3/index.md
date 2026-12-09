# 🇨🇴 哥伦比亚 — RUES 企业完整核验 (v3)

> 通过 NIT 与登记类别查询哥伦比亚 RUES 完整企业信息。GET /v3/co/rues-complete。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/rues-complete-v3/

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
| `documentType` | `string` | Yes | — | 必须为 NIT。 |
| `documentNumber` | `string` | Yes | — | 税号；服务端会去除非字母数字字符。 Example: `1121329661`. |
| `category` | `string` | Yes | — | 必填。RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS。 |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "1121329661",
  "category": "RM"
}
```

本接口从哥伦比亚 **RUES**（*Registro Único Empresarial y Social*）按 **NIT** 与 **登记类别（category）** 返回 **完整** 企业档案。若只需 **摘要**，请使用 **`GET /v3/co/rues`**（英文说明：[Colombia RUES (v3)](https://docs.verifik.co/business-validation/colombia-rues-v3)）。

## API 参考

### 说明

- 本路由 **仅** 支持上表参数。**`municipality`**、**`chamber`**、**`page`** **不是** **`GET /v3/co/rues-complete`** 的有效查询参数。
- 完整响应示例见英文文档 [RUES Complete Business Validation (v3)](https://docs.verifik.co/business-validation/rues-complete-v3)。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v3/co/rues-complete
```

- Query params: `documentType`, `documentNumber`, `category`
