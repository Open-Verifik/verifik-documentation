# 阿根廷 — 政治公众人物（PEP / UIF Res. 35/2023）

> 依据 UIF 第 35/2023 号决议、Decreto 823/2021 和国家公共行政部门，将阿根廷公民（DNI、CUIT、CUIL）和全名与官方 PEP 登记进行比对，并适用卸任后 2 年的回溯期。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/argentina-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/politically-exposed-persons`

依据 UIF 第 35/2023 号决议、Decreto 823/2021 和国家公共行政部门，将阿根廷公民（DNI、CUIT、CUIL）和全名与官方 PEP 登记进行比对，并适用卸任后 2 年的回溯期。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 阿根廷 DNI、CUIT 或 CUIL（例如 12063372 或 22195694）。省略 fullName 时必填。 |
| `dni` | `string` | Conditional | — | documentNumber 的别名。 |
| `documentType` | `string` | No | — | 证件类型：DNI（默认）、CUIT 或 CUIL。 |
| `fullName` | `string` | Conditional | — | 待筛查个人的法定全名。省略证件号码时必填。 |
| `includeFormer` | `boolean` | No | `s` | 包含法定 2 年回溯期内的前 PEP（*ex-PEP*）。默认为 true。 |

### Example Query

```json
{
  "documentNumber": "12063372",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12063372",
    "fullName": "JAVIER GERARDO MILEI",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "JAVIER GERARDO MILEI",
        "documentNumber": "12063372",
        "entity": "PRESIDENCIA DE LA NACIÓN ARGENTINA",
        "position": "PRESIDENTE DE LA NACIÓN",
        "category": "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de la República Argentina / Presidencia"
      }
    ],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
    "documentType": "DNI",
    "documentNumber": "35123456",
    "fullName": "MARTIN FEDERICO SANCHEZ",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
  "message": "missing documentNumber (DNI/CUIT) or fullName."
}
```

为反洗钱和反恐怖融资（AML/CFT）目的，通过 **DNI、CUIT 或 CUIL（`documentNumber`）**或**法定全名（`fullName`）**，将阿根廷公民与整合后的官方政治公众人物（PEP）登记进行比对，依据如下：

- **Resolución UIF N° 35/2023** (*Nómina de Personas Expuestas Políticamente de la Unidad de Información Financiera*)
- **Decreto N° 823/2021** (Régimen de Integridad y Transparencia de la Administración Pública Nacional)
- 强制性的**卸任后 2 年回溯期**（停止公职后的 *período de carencia*）。

---

## API 参考

### 说明

- 面向金融机构、金融科技公司、货币兑换机构、保险公司以及受 UIF Argentina 监管实体的合规筛查。
- 当 `includeFormer=true` 时，处于法定 2 年回溯期内的前公职人员会以 `isFormerPep: true` 和 `isPep: true` 返回。
- 在沙盒模式下，测试 DNI 包括 `12063372`（阿根廷总统）、`22195694`（经济部长）和 `35123456`（无记录/非 PEP）。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/ar/politically-exposed-persons
```

- 查询参数：`documentNumber`、`dni`、`documentType`、`fullName`、`includeFormer`
