# 哥伦比亚 — 诉前调解与个人破产

> 按证件号码查询哥伦比亚的诉前调解记录和个人破产申请。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/colombia-sicaac-cases/

Verifik 提供对哥伦比亚官方法定争议解决和个人破产登记的直接访问。根据哥伦比亚法律（Ley 640 和 Ley 2220），在向法院提起民事、商事或劳动诉讼之前，庭外调解是强制性的法定前置条件（*requisito de procedibilidad*）。

此 API 提供**防欺诈早期预警信号**，在商业纠纷和破产申请出现在法院案卷（Rama Judicial）或征信机构**之前 60 至 120 天**即可发现。

---

## 1. 诉前调解案件

### 端点

```http
GET https://api.verifik.co/v2/co/sicaac/cases
```

*别名路由：* `GET https://api.verifik.co/v2/co/legal/prelitigation`

### 请求头

| 姓名          | 值              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| 授权 | `Bearer <token>`   |

### 查询参数

| 参数 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `documentType` | string | No | 证件类型：`CC`（默认）、`CE`、`TI`、`RC`、`PAS`、`NIT`、`NIE`、`PPT`。 |
| `documentNumber` | string | **是** | 证件号码（例如 `75086330` 或 `900123456`）。 |

### 响应示例

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "CONCILIACION",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "asConvocado": 1,
      "asConvocante": 0,
      "riskLevel": "HIGH"
    },
    "cases": [
      {
        "caseType": "CONCILIACION",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "CONVOCADO",
        "filingDate": "2016-06-17",
        "isInsolvencyCenter": true
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## 2. 个人破产登记册（*Persona Natural No Comerciante*）

核实个人是否已根据哥伦比亚《通用诉讼法典》第四编（Ley 1564 / Ley 2220）申请破产重组或清算。

### 端点

```http
GET https://api.verifik.co/v2/co/sicaac/insolvency
```

*别名路由：* `GET https://api.verifik.co/v2/co/legal/insolvency`

### 响应示例

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "mechanism": "INSOLVENCIA",
    "hasRecords": true,
    "totalCases": 1,
    "summary": {
      "insolvencyStatus": "EN_TRAMITE",
      "riskLevel": "CRITICAL"
    },
    "cases": [
      {
        "caseType": "INSOLVENCIA_PERSONA_NATURAL",
        "entityName": "CENTRO DE ARBITRAJE Y CONCILIACION DE LA CÁMARA DE COMERCIO DE MANIZALES POR CALDAS",
        "role": "DEUDOR",
        "filingDate": "2016-06-17",
        "status": "EN_TRAMITE"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 18:25:00",
    "message": "Official consultation completed successfully"
  }
}
```

---

## 沙盒测试

在沙盒模式下使用以下固定的模拟资料进行测试：

| 证件号码 | 类型 | 预期行为 |
| :--- | :--- | :--- |
| `75086330` | `CC` | 作为 `CONVOCADO` 的进行中争议记录（高风险）/ 进行中的破产（严重）。 |
| `10254228` | `CC` | 作为 `CONVOCANTE` 的调解记录（低风险）。 |
| `900123456` | `NIT` | 企业商事调解案件（中风险）。 |
| `12345678` | `CC` | 无相关记录（`hasRecords: false`、`totalCases: 0`）。 |
