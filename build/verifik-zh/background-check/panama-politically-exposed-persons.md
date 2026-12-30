# 巴拿马 — 政治公众人物（PEP / Ley 23 de 2015 与 SBP 10-2015）

> 将巴拿马公民（Cédula / CCPA）和全名与 Ley N° 23 de 2015、Acuerdo SBP N° 10-2015、国民议会议员和行政部门高级官员的官方 PEP 登记进行比对，并适用卸任后 2 年的回溯期。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/panama-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/politically-exposed-persons`

将巴拿马公民（Cédula / CCPA）和全名与 Ley N° 23 de 2015、Acuerdo SBP N° 10-2015、国民议会议员和行政部门高级官员的官方 PEP 登记进行比对，并适用卸任后 2 年的回溯期。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | 巴拿马 Cédula（例如 8-204-1062 或 8-0204-01062）。省略 fullName 时必填。 |
| `documentNumber` | `string` | Conditional | — | cedula 的别名。 Example: `8-204-1062`. |
| `documentType` | `string` | No | — | 证件类型：CEDULA（默认）或 CCPA。 |
| `fullName` | `string` | Conditional | — | 待筛查个人的法定全名。省略 cédula 时必填。 |
| `includeFormer` | `boolean` | No | `s` | 包含卸任后法定 2 年期限内的前 PEP（*ex-PEP*）。默认为 true。 |

### Example Query

```json
{
  "documentNumber": "8-204-1062",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-204-1062",
    "fullName": "LAURENTINO CORTIZO COHEN",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA"
    ],
    "matches": [
      {
        "fullName": "LAURENTINO CORTIZO COHEN",
        "documentNumber": "8-204-1062",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE PANAMÁ",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Panamá / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Non-PEP)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-712-901",
    "fullName": "MARIA DEL CARMEN RIOS",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing cedula (documentNumber) or fullName."
}
```

为满足反洗钱（AML/CFT）合规要求，通过 **Cédula（`documentNumber` 或 `cedula`）**或**法定全名（`fullName`）**，将巴拿马公民与整合后的官方政治公众人物（PEP）登记进行比对，依据如下：

- **Ley N° 23 de 2015** (*Que adopta medidas para prevenir el blanqueo de capitales, el financiamiento del terrorismo y el financiamiento de la proliferación de armas de destrucción masiva*)
- **Acuerdo SBP N° 10-2015** (Superintendencia de Bancos de Panamá - Prevención de Blanqueo de Capitales)
- 强制性的**卸任后 2 年回溯期**（停止公职后的 *período de carencia*）。

---

## API 参考

### 说明

- 面向受巴拿马 AML 法律监管的金融机构、律师、会计师、房地产开发商和特定非金融行业（*APNFD*）的强制性合规工具。
- 当 `includeFormer=true` 时，最近 2 年内卸任的人员会以 `isFormerPep: true` 和 `isPep: true` 返回。
- 在沙盒模式下，测试 cédula 包括 `8-204-1062`（行政官员）、`8-161-172`（国民议会议员）和 `8-712-901`（无记录/非 PEP）。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/pa/politically-exposed-persons
```

- 查询参数：`cedula`、`documentNumber`、`documentType`、`fullName`、`includeFormer`
