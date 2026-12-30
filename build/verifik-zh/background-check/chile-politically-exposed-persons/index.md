# 智利 — 政治公众人物（PEP / Ley 19.913 与 UAF）

> 依据 Ley N° 19.913、Circular UAF N° 49/2012 和高级公职人员登记，将智利公民（RUT）和全名与官方 PEP 登记进行比对，并适用卸任后 2 年的回溯期。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/chile-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/politically-exposed-persons`

依据 Ley N° 19.913、Circular UAF N° 49/2012 和高级公职人员登记，将智利公民（RUT）和全名与官方 PEP 登记进行比对，并适用卸任后 2 年的回溯期。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | 智利 RUT 号码（例如 16152235-6 或 7012456-8）。省略 fullName 时必填。 |
| `documentNumber` | `string` | Conditional | — | rut 的别名。 Example: `16152235-6`. |
| `documentType` | `string` | No | — | 证件类型：RUT（默认）。 |
| `fullName` | `string` | Conditional | — | 待筛查人员的法定全名。省略 RUT 时必填。 |
| `includeFormer` | `boolean` | No | `s` | 包含法定 2 年回溯期内的前 PEP（*ex-PEP*）。默认为 true。 |

### Example Query

```json
{
  "documentNumber": "16152235-6",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "RUT",
    "documentNumber": "16152235-6",
    "fullName": "GABRIEL BORIC FONT",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "GABRIEL BORIC FONT",
        "documentNumber": "16152235-6",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE CHILE",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Chile / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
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
    "documentType": "RUT",
    "documentNumber": "18945612-3",
    "fullName": "CAMILA ANDREA SILVA SOTO",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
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
  "message": "missing rut (documentNumber) or fullName."
}
```

为反洗钱和反恐怖融资（AML/CFT）目的，通过 **RUT（`documentNumber` 或 `rut`）**或**法定全名（`fullName`）**，将智利公民与整合后的官方政治公众人物（PEP）登记进行比对，依据如下：

- **Ley N° 19.913** (*Crea la Unidad de Análisis Financiero y modifica diversas disposiciones en materia de lavado y blanqueo de activos*)
- **Circular UAF N° 49/2012** (Instrucciones sobre Personas Expuestas Políticamente)
- 强制性的**卸任后 2 年回溯期**（离开公职后的 *período de carencia*）。

---

## API 参考

### 说明

- 面向金融机构、金融科技公司、证券经纪商以及受 UAF Chile 监管的报告义务实体的合规筛查。
- 当 `includeFormer=true` 时，最近 2 年内卸任的前公职人员会以 `isFormerPep: true` 和 `isPep: true` 返回。
- 在沙盒模式下，测试 RUT 包括 `16152235-6`（总统）、`7012456-8`（财政部长）和 `18945612-3`（无记录/非 PEP）。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/cl/politically-exposed-persons
```

- 查询参数：`rut`、`documentNumber`、`documentType`、`fullName`、`includeFormer`
