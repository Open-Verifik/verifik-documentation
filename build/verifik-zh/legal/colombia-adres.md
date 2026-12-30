# 哥伦比亚 — ADRES（BDUA 参保信息）

> 通过 GET /v2/co/adres 查询哥伦比亚 ADRES / BDUA 医疗参保状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-adres/

### Endpoint

**GET** `https://api.verifik.co/v2/co/adres`

此接口仅支持 GET（查询参数）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、PA、PE、PEP、PPT 之一。 |
| `documentNumber` | `string` | Yes | — | 不含空格或标点的证件号码。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "affiliations": [
      {
        "affiliationType": "COTIZANTE",
        "effectiveDate": "01/02/2025",
        "endDate": "31/12/2999",
        "entity": "EPS EJEMPLO S.A.",
        "regime": "CONTRIBUTIVO",
        "status": "ACTIVO"
      }
    ],
    "arrayName": [
      "NOMBRE",
      "EJEMPLO"
    ],
    "department": "CUNDINAMARCA",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "NOMBRE",
    "fullName": "NOMBRE EJEMPLO",
    "lastName": "EJEMPLO",
    "municipality": "BOGOTA D.C."
  },
  "signature": {
    "dateTime": "August 10, 2026 3:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, PA, PE, PEP, PPT]"
}
```

Verifik 使用 **`documentType`** 和 **`documentNumber`** 查询 **ADRES**（*Administradora de los Recursos del Sistema General de Seguridad Social en Salud*）/ **BDUA** 参保状态。

当您需要来自 ADRES/BDUA 的 **EPS 参保情况**、**制度类型**和**状态**时，请使用此接口。它与 [`GET /v2/co/afiliaciones`](/verifik-zh/legal/verify-colombian-affiliations) **不同**，后者返回范围更广的 RUAF/SISPRO 社会保障数据（EPS、ARL、养老金、cajas、cesantías），且需要证件签发日期 **`date`**。

## 此 API 返回的内容

- **身份**字段（如有：`firstName`、`lastName`、`fullName`、`arrayName`、证件类型/号码）
- 来源返回时的**位置**信息（`department`、`municipality`）
- **`affiliations`** — 参保记录行数组，包含 `status`、`entity`（EPS）、`regime`、`effectiveDate`、`endDate`、`affiliationType`
- **已签名**的 Verifik 响应

## 说明

- 视来源而定，**`affiliations`** 可能为空或包含已失效的历史记录行。
- 请将响应视为**敏感个人/健康数据**，并遵守哥伦比亚隐私规定。
- 如需多数据块的 RUAF/SISPRO 产品（EPS + ARL + 养老金 + …），请改用 [`GET /v2/co/afiliaciones`](/verifik-zh/legal/verify-colombian-affiliations)。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/adres
```

- 查询参数：`documentType`、`documentNumber`
