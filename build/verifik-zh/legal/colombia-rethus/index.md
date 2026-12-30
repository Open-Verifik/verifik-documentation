# 哥伦比亚 — RETHUS（卫生专业人员登记册）

> 通过 GET /v2/co/cedula/rethus 查询哥伦比亚 RETHUS 登记中的卫生行业人才数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-rethus/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/rethus`

相同字段也可通过 POST JSON 请求体发送。GET 使用以下查询参数。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、PPT 之一。 |
| `documentNumber` | `string` | Yes | — | 不含空格或标点的证件号码（长度 5–15）。 Example: `123456789`. |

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
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MARIA",
    "lastName": "GOMEZ LOPEZ",
    "fullName": "MARIA GOMEZ LOPEZ",
    "rethus": {
      "status": "ACTIVO EN RETHUS",
      "academic": [
        {
          "type": "Pregrado",
          "originDegree": "Nacional",
          "profession": "MÉDICO GENERAL",
          "startDate": "01/01/2010",
          "administrativeAct": "…",
          "entity": "…"
        }
      ],
      "dataSSO": [
        {
          "typeBenefit": "…",
          "typePlaceBenefit": "…",
          "placeBenefit": "…",
          "startDate": "…",
          "endDate": "…",
          "modalityBenefit": "…",
          "programBenefit": "…",
          "entity": "…"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "documentType must be one of [CC, CE, PPT]"
}
```

Verifik 使用 **`documentType`** 和 **`documentNumber`** 在 **RETHUS**（*Registro Único Nacional de Talento Humano en Salud*）中确认身份。流程首先通过哥伦比亚公民查询确定该人，然后在 RETHUS 中查询**登记状态**、**学历**资格，以及来源返回时的**社会保障/福利（SSO）**记录行。

在允许使用 RETHUS 数据的情况下，可将此接口用于**资质认证**、**合规**和**人员**核查。

## 此 API 返回的内容

- 来自公民匹配结果的**身份**字段（姓名各部分、证件类型/号码）
- **`rethus.status`** — RETHUS 结果表中的登记状态文本
- **`rethus.academic`** — 学历/职业记录行数组（类型、学位来源、职业、日期、机构等，如有）
- **`rethus.dataSSO`** — 福利 / 形式 / 机构记录行（如有）
- **已签名**的 Verifik 响应

## 功能

- 验证接受的**证件类型**：**CC**、**CE**、**PPT**
- **无需签发日期**（与其他一些哥伦比亚接口不同）
- **GET** 与 **POST** 共用同一处理程序

## 使用场景

- **医院**和**诊所**的资质认证
- 对卫生专业人员的**监管**和**保险**核查

### 说明

- RETHUS 会在公民匹配成功**之后**查询；如果上游无法确定该人，您可能会收到 **404** 或其他错误。
- 当门户未返回任何记录行时，**`rethus.academic`** 和 **`rethus.dataSSO`** 可能为**空数组**。
- 验证码或来源中断可能表现为 **5xx** 或 **`Endpoint_out_of_service`** 类错误，具体取决于处理方式。
- 请将响应视为**敏感个人数据**，并遵守哥伦比亚健康隐私规定。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/cedula/rethus
```

- 查询参数：`documentType`、`documentNumber`
