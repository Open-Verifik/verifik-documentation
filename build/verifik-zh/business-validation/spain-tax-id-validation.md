# 西班牙 — 税号验证（NIF / NIE / CIF）

> 验证西班牙税务识别码（NIF、NIE、CIF），包括加密校验和验证、实体类型解析以及 VIES 登记状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/spain-tax-id-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/es/tax-id/validate`

依据官方加密校验公式和税务机关官方数据库验证西班牙税务标识。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 要验证的西班牙税务标识（例如 A28015865、12345678Z、Y1234567X）。 |
| `documentType` | `string` | No | — | 明确指定的证件分类（NIF、NIE 或 CIF）。如省略，服务会根据语法自动推断类型。 |

### Example Query

```json
{
  "documentNumber": "A28015865",
  "documentType": "CIF"
}
```

### Sample Responses

#### 200 (Valid Corporate CIF)

```json
{
  "data": {
    "valid": true,
    "documentNumber": "A28015865",
    "documentType": "CIF",
    "category": "CORPORATION_CIF",
    "entityTypeDescription": "Sociedad Anónima",
    "province": "Madrid",
    "viesRegistered": true,
    "businessName": "TELEFONICA SA"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid Checksum)

```json
{
  "data": {
    "valid": false,
    "documentNumber": "A28015869",
    "documentType": "CIF",
    "category": "INVALID_CHECKSUM",
    "entityTypeDescription": null,
    "province": null,
    "viesRegistered": false,
    "businessName": null
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official tax authority service is temporarily unavailable. Please retry shortly."
}
```

**西班牙税号验证 API** 用于核实西班牙税务识别码，验证本国公民（*NIF*）、外国居民（*NIE*）和企业实体（*CIF*）。

该服务会执行官方校验位算法（个人 NIF/NIE 采用模 23 校验字母，企业 CIF 采用模 11 校验和），对法律形式和注册省份进行分类，并在欧洲 VIES 数据库中交叉核对登记情况。

---

## API 参考

### 说明

- **CIF 中的实体类型：** 首字母表示法律形式（`A`：Sociedad Anónima，`B`：Sociedad de Responsabilidad Limitada，`C`：Sociedad Colectiva，`G`：Asociaciones 等）。
- **省份判定：** 数字部分的前两位标识注册所在的省级机构（例如 `28` 代表马德里，`08` 代表巴塞罗那）。
- **VIES 登记：** `viesRegistered` 标志表示该实体是否在官方税务机关拥有有效的欧盟内部增值税经营者登记。

---

## 沙盒测试

在沙盒模式下使用以下测试参数，可模拟每种响应场景，且不消耗生产额度：

| 场景 | 需传入的参数 | 预期的 HTTP 状态与结果 |
| :--- | :--- | :--- |
| **有效的企业 CIF（Sociedad Anónima）** | `documentNumber: "A28015865"` | `200 OK` — `valid: true`, `documentType: "CIF"`, `entityTypeDescription: "Sociedad Anónima"`, `province: "Madrid"`, `businessName: "TELEFONICA SA"` |
| **有效的个人 DNI / NIF** | `documentNumber: "12345678Z"` | `200 OK` — `valid: true`, `documentType: "NIF"`, `category: "INDIVIDUAL_DNI"` |
| **校验位无效** | `documentNumber: "A28015860"` | `200 OK` — `valid: false`, `expectedCheckCharacter: "5"` |
| **未找到** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **缺少参数** | 省略 `documentNumber` | `409 Conflict` — `code: "MissingParameter"` |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/es/tax-id/validate
```

- 查询参数：`documentNumber`、`documentType`
