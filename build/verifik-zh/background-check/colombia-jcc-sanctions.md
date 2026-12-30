# 哥伦比亚 — Junta Central de Contadores（JCC）纪律处罚

> 通过 JCC 官方登记，核验哥伦比亚注册会计师和审计事务所的纪律处分、停业和执照吊销情况。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/colombia-jcc-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/jcc`

*别名路由：* GET https://api.verifik.co/v2/co/jcc/sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 要查询的证件号码（5 至 15 位数字，不含点或连字符）。例如 14322443 或 900123456。 |
| `documentType` | `string` | No | — | 证件类型：CC（默认）、CE 或 NIT。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "14322443"
}
```

### Sample Responses

#### 200 (Sanctions Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "14322443",
    "fullName": "CARLOS ARTURO VALENCIA",
    "hasSanctions": true,
    "totalSanctions": 1,
    "sanctions": [
      {
        "sanctionType": "SUSPENSIÓN",
        "accountantName": "CARLOS ARTURO VALENCIA",
        "documentNumber": "14322443",
        "legalProcess": "2023-511",
        "resolution": "T-018-2026",
        "resolutionDate": "2026-03-26",
        "effectiveDate": "2026-09-30",
        "startDate": "2026-10-01",
        "months": 3,
        "endDate": "2027-01-01",
        "registrationDate": "2026-10-01"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Sanctions)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "fullName": null,
    "hasSanctions": false,
    "totalSanctions": 0,
    "sanctions": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

**Junta Central de Contadores（JCC）**是依据 Ley 43 de 1990 和 Decreto 1955 de 2010 设立的哥伦比亚会计行业官方纪律裁决机构和监管机构。

Verifik 与官方登记直接集成，可核验个人注册会计师（*Contador Público*）或会计师事务所（*Sociedad de Contadores Públicos*）是否存在当前或历史的纪律处分、停业，或执业证（*Tarjeta Profesional*）被吊销的情况。

---

## API 参考

### 使用场景

- **供应商与审计师准入：** 确保外部审计团队、法定审计师（*Revisores Fiscales*）和会计顾问保持良好的执业记录。
- **企业合规与 SOX：** 验证签字会计师依据哥伦比亚法律具有认证财务报表的合法资格，从而降低财务报告风险。
- **采购与招标：** 在公共和私营招标中聘用咨询或会计公司时，满足法定要求。

---

## 沙盒测试

在沙盒环境中使用以下结果固定的测试标识：

| 证件号码 | 类型 | 预期结果 |
| :--- | :--- | :--- |
| `14322443` | `CC` | 受处罚会计师档案（`hasSanctions: true`，有效停业决议 `T-018-2026`）。 |
| `75086330` | `CC` | 受处罚会计师档案（`hasSanctions: true`，停业 3 个月）。 |
| `12345678` | `CC` | 无处罚记录（`hasSanctions: false`、`totalSanctions: 0`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/jcc
```

- 查询参数：`documentNumber`、`documentType`
