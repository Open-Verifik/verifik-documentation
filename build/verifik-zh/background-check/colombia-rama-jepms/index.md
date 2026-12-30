# 哥伦比亚 — Juzgados de Ejecución de Penas y Medidas de Seguridad（JEPMS）

> 查询哥伦比亚 25 个 JEPMS 司法辖区的刑罚执行案卷、服刑情况、羁押状态（PPL）和假释裁定。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/colombia-rama-jepms/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/jepms`

*别名路由：* GET https://api.verifik.co/v2/co/rama/juzgado/expedientes

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 哥伦比亚国民身份证或外国人身份证号码。未指定 lastName 时必填。 Example: `75086330`. |
| `documentType` | `string` | No | — | 证件类型：CC（默认）、CE、PAS、TI。 |
| `lastName` | `string` | Conditional | — | 被告人姓氏。未提供 documentNumber 时必填。 |
| `city` | `string` | No | `s` | 司法辖区城市标识（例如 bogota、medellin、cali）。默认为 bogota。设为 all 可同时搜索所有主要司法辖区。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "75086330",
  "city": "bogota"
}
```

### Sample Responses

#### 200 (Sentence Docket Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "city": "BOGOTA",
    "hasRecords": true,
    "totalRecords": 1,
    "records": [
      {
        "radicado": "11001600000020180123400",
        "juzgado": "JUZGADO 15 DE EJECUCION DE PENAS Y MEDIDAS DE SEGURIDAD DE BOGOTA",
        "delito": "HOMICIDIO CULPOSO / HURTO CALIFICADO",
        "condena": "48 MESES",
        "estado": "ACTIVO",
        "pplStatus": "EN_LIBERTAD_CONDICIONAL",
        "fechaReparto": "2018-05-14",
        "ultimaActuacion": "AUTO - LIQUIDACION DEFINITIVA DE PENA",
        "fechaActuacion": "2024-02-10"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Dockets)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "city": "BOGOTA",
    "hasRecords": false,
    "totalRecords": 0,
    "records": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or lastName must be provided"
}
```

**Juzgados de Ejecución de Penas y Medidas de Seguridad（JEPMS）**是哥伦比亚司法机关（**Rama Judicial**）内的专门法院，负责监督依据哥伦比亚刑法（*Ley 599 de 2000*）和刑事诉讼法（*Ley 906 de 2004*）作出的刑事判决和保安处分的执行、落实与遵守。

与普通审判法院的案卷不同，JEPMS 记录专门追踪已被正式刑事定罪的个人。该系统可实时显示监狱服刑状态（*PPL - Persona Privada de la Libertad*）、居家监禁（*prisión domiciliaria*）、假释（*libertad condicional*）、外出工作许可以及刑罚终止裁定。

---

## 支持的司法辖区

API 直接连接覆盖 **25 个司法辖区**的官方司法信息系统：

| 地区 | 支持的城市标识 |
| :--- | :--- |
| **首都与中部** | `bogota`, `tunja`, `ibague`, `neiva`, `villavicencio`, `acacias` |
| **安蒂奥基亚与咖啡区** | `medellin`, `pereira`, `manizales`, `armenia` |
| **西南部** | `cali`, `palmira`, `buga`, `popayan`, `pasto`, `florencia` |
| **加勒比与北部** | `barranquilla`, `cartagena`, `santamarta`, `valledupar`, `monteria`, `bucaramanga` |
| **边境与亚马孙** | `arauca`, `quibdo`, `leticia` |

---

## API 参考

### 使用场景

- **强化犯罪记录核验：** 不仅限于警方无犯罪证明，还可识别正在进行的刑罚执行程序、缓刑条件和未执行的逮捕令。
- **高信任度招聘与安全审查：** 对保安人员、贵重物品运输、武装押运、教育人员和高管职位至关重要。
- **法律合规：** 确认个人是否因正在执行的刑罚而被剥夺公民权利资格（*inhabilidad para el ejercicio de funciones públicas*）。

---

## 沙盒测试

在沙盒环境中测试结果固定的执行场景：

| 标识符 | 类型 | 城市 | 预期行为 |
| :--- | :--- | :--- | :--- |
| `75086330` | `CC` | `bogota` | 有效的刑罚执行案卷（`hasRecords: true`、`pplStatus: "EN_LIBERTAD_CONDICIONAL"`）。 |
| `10254228` | `CC` | `medellin` | 刑罚已执行完毕/已消灭的历史案卷（`pplStatus: "EXTINGUIDA"`）。 |
| `12345678` | `CC` | `bogota` | 无相关记录（`hasRecords: false`、`totalRecords: 0`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/rama/jepms
```

- 查询参数：`documentNumber`、`documentType`、`lastName`、`city`
