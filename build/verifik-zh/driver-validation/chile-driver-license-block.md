# 🇨🇱 智利 — 驾驶证冻结与暂停记录

> Canonical docs: https://docs.verifik.co/verifik-zh/driver-validation/chile-driver-license-block/
"@context": "https://schema.org",
	"@type": "TechArticle",
	headline: "智利驾驶证冻结与暂停核验 | Registro Civil | Verifik API",
	description:
		"通过智利民事登记处（Registro Civil）核验驾驶证全国冻结状态：持有人姓名、冻结状态、原因及命令日期。",
	articleSection: "API 文档",
	keywords: "智利驾驶证冻结, Registro Civil, bloqueo licencia conducir, Verifik API, 车队合规",
	about: {
		"@type": "Thing",
		name: "驾驶证冻结核验 API"}};

# 🇨🇱 智利 — 驾驶证冻结与暂停记录

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license/block`

通过 RUN 查询智利民事登记处（Registro Civil）全国驾驶证冻结登记系统：验证驾驶证是否被吊销或限制、持有人姓名及冻结明细，适用于车队管理与 KYC 合规。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 包含校验位（DV）的智利 RUN 号。点号和连字符可选（如 18.347.440-5 或 18347440-5）。校验位必须符合 Modulo 11 算法。 |

### Example Query

```json
{
  "documentNumber": "18347440-5"
}
```

### Sample Responses

#### 200 (无冻结记录)

```json
{
  "data": {
    "documentNumber": "18347440-5",
    "fullName": "MACÍAS IBARRA LEONARDO ANTONIO",
    "hasBlock": false,
    "blockStatusText": "NO SE REGISTRA BLOQUEO para los datos ingresados"
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "B752U"
}
```

#### 200 (存在冻结记录)

```json
{
  "data": {
    "documentNumber": "10000001-6",
    "fullName": "GONZÁLEZ PÉREZ JUAN CARLOS",
    "licenseNumber": "10000001",
    "hasBlock": true,
    "blockStatusText": "REGISTRA BLOQUEO",
    "block": {
      "date": "15/03/2024",
      "type": "JUDICIAL",
      "reason": "ORDEN JUDICIAL JUZGADO POLICIA LOCAL",
      "status": "REGISTRA BLOQUEO",
      "code": "1"
    }
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "A1B2C"
}
```

#### 404 (未找到)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (校验位错误)

```json
{
  "code": "invalid_check_digit",
  "message": "documentNumber has a check digit (DV) that does not match the RUN/RUT. Send the number with the correct check digit, or without it."
}
```

#### 409 (缺少校验位)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber must be a Chilean RUN with a valid check digit, e.g. 12345678-5"
}
```

通过 RUN 查询智利民事登记与身份服务局（**Servicio de Registro Civil e Identificación**）的全国驾驶证冻结登记系统。

与仅覆盖单一市镇的市政门户不同，本端点提供智利法院及行政主管机关下达的驾驶证冻结与吊销决定的**全国覆盖数据**。

## 特性

- **全国统一登记**: 官方数据直接来源于智利 Servicio de Registro Civil e Identificación。
- **即时冻结状态**: 通过 `hasBlock: true/false` 快速确认驾照有效性。
- **持有人实名校验**: 返回驾驶资质关联的正式法定全名。
- **冻结详细元数据**: 包含法院命令日期、冻结类型及具体法定事由。
- **Modulo 11 校验保护**: 前置校验位识别，杜绝因输入失误而扣减服务额度。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license/block
```

- Query params: `documentNumber`
