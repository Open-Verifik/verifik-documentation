# 哥伦比亚 — RUES 企业查询 (v2，旧版)

> 通过 NIT 查询哥伦比亚 RUES 基础登记信息（旧版 v2）。GET /v2/co/rues。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/colombia-rues-v2/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rues`

通过 NIT 查询哥伦比亚 RUES 基础登记信息（旧版 v2）。GET /v2/co/rues。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `nit` | `string` | Yes | — | 企业税号 (NIT)，无空格或标点。 Example: `900265177`. |

### Example Query

```json
{
  "nit": "900265177"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "…",
    "message": "Certified by Verifik.co"
  }
}
```

通过旧版 **v2** API 使用 **NIT** 在 **RUES** 中核验哥伦比亚企业，返回基础登记数据。v2 完整档案请用 `GET /v2/co/rues/complete`。新集成请优先 [RUES 企业查询 (v3)](/business-validation/colombia-rues-v3)。

## 应选用哪个接口？(v2)

| | **`GET /v2/co/rues`**（本接口） | **`GET /v2/co/rues/complete`** |
| --- | --- | --- |
| **用途** | 按 NIT 快速核验 | **完整** 企业信息 |
| **参数** | `nit` | `nit` |
| **目录定价** | 较低（如 **0.2** / **0.3** SmartCheck） | 较高（如 **0.3** / **0.4** SmartCheck） |

### 说明

- **旧版：** 新项目请优先 **v3**（[基础](/business-validation/colombia-rues-v3) / [完整](/business-validation/rues-complete-v3)）。
- v2 **完整** RUES 数据请用 **`GET /v2/co/rues/complete`**。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/rues
```

- Query params: `nit`
