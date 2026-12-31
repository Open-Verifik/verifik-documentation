# 哥伦比亚 — RUI 分类

> 通过 GET /v2/co/rui 查询 DNP Ventanilla Social 的 Registro Universal de Ingresos（RUI）分类。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/colombia-rui/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rui`

此接口使用 GET（查询参数）。也接受请求体字段相同的 POST。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、TI、PPT、PEP、RC 之一。 |
| `documentNumber` | `string` | Yes | — | 证件号码，不含空格或标点（5–15 个字符）。 Example: `10000001`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codMpio": "11001",
    "departamento": "BOGOTA D.C.",
    "documentNumber": "10000001",
    "documentType": "CC",
    "edad": "26",
    "grupRui": "A",
    "grupoIngresos": "Solo ingreso estimado",
    "municipio": "BOGOTA",
    "nivelRui": "A01",
    "nombre": "MARIA ELENA LOPEZ GARCIA",
    "sexo": "Femenino"
  },
  "signature": {
    "dateTime": "August 10, 2026 8:00 PM",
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
  "message": "documentType must be one of [CC, CE, TI, PPT, PEP, RC]"
}
```

Verifik 使用 **`documentType`** 和 **`documentNumber`**，通过 **DNP Ventanilla Social** 查询 **Registro Universal de Ingresos（RUI）**。

> **INFO: 取代 SISBEN**
本产品取代已停用的 SISBEN 查询（`GET /v2/co/sisben`）。如需获取 Ventanilla Social 当前的收入组分类，请使用 **`GET /v2/co/rui`**。

## 此 API 返回的内容

- **`grupoIngresos`** — 收入组说明（来源返回时提供）
- **`grupRui`** / **`nivelRui`** — RUI 组别字母和分类级别（例如 `A` / `A01`）
- **位置** — `municipio`、`departamento`、`codMpio`
- **个人字段** — `nombre`、`sexo`、`edad`（如有）
- 证件标识（`documentType`、`documentNumber`）以及**已签名**的 Verifik 响应

## 说明

- **沙盒**：使用证件号码 **`10000001`–`10000010`**（以及标准沙盒错误用例），无需调用真实数据源即可测试分类响应。
- 请将响应视为**敏感个人数据**，并遵守哥伦比亚的隐私规定。
- 字段是否存在可能因数据源的可用性而异；对于可选的个人/位置字段，请始终处理空值。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/rui
```

- 查询参数：`documentType`、`documentNumber`
