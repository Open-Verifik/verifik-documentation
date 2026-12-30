# 秘鲁 — 政治公众人物（PEP / SBS PLAFT）

> 依据 SBS 第 2660-2015 号决议、SBS 第 4349-2016 号决议（经 Res. SBS 00199-2025 和 02868-2025 修订）以及 PLAFT 法规，将秘鲁 DNI 或 CE 号码和全名与秘鲁官方 PEP 名录进行比对。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/peru-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/politically-exposed-persons`

依据 SBS 第 2660-2015 号决议、SBS 第 4349-2016 号决议（经 Res. SBS 00199-2025 和 02868-2025 修订）以及 PLAFT 法规，将秘鲁 DNI 或 CE 号码和全名与秘鲁官方 PEP 名录进行比对。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 秘鲁 DNI（8 位数字）或 CE（9–12 位字母数字字符）。省略 fullName 时必填。 Example: `06256217`. |
| `documentType` | `string` | No | — | DNI（默认）或 CE。 |
| `fullName` | `string` | Conditional | — | 待筛查个人的全名（例如 DINA ERCILIA BOLUARTE ZEGARRA）。省略 documentNumber 时必填。 |
| `includeFormer` | `boolean` | No | `s` | 包含 Res. SBS 4349-2016 / 02868-2025 规定的离任后 2 年回溯期内的前 PEP（*ex-PEP*）。默认为 true。设为 false 则仅返回当前在任的职务。 |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "06256217",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match Found)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "06256217",
    "fullName": "DINA ERCILIA BOLUARTE ZEGARRA",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": true,
    "totalMatches": 2,
    "categories": [
      "a",
      "b"
    ],
    "includeFormer": true,
    "matches": [
      {
        "fullName": "DINA ERCILIA BOLUARTE ZEGARRA",
        "documentType": "DNI",
        "documentNumber": "06256217",
        "position": "PRESIDENTA DE LA REPÚBLICA DEL PERÚ",
        "entity": "DESPACHO PRESIDENCIAL",
        "category": "a",
        "categoryLabel": "President of the Republic, Vice Presidents, Members of Congress, and Parliamentarians",
        "categoryLabelEs": "Presidente de la República, Vicepresidentes, Congresistas y Parlamentarios",
        "department": "LIMA",
        "startDate": "2022-12-07",
        "endDate": null,
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": false,
        "source": "PORTAL DEL ESTADO PERUANO / CONTRALORÍA GENERAL DE LA REPÚBLICA",
        "sourceUrl": "https://www.gob.pe/presidencia",
        "fiscalYear": "2025",
        "declarationOpportunity": "AL INICIO"
      }
    ],
    "regulation": {
      "framework": "Resolución SBS N° 2660-2015 / Resolución SBS N° 4349-2016 (modificada por Res. SBS N° 00199-2025 y N° 02868-2025)",
      "lookbackYears": 2,
      "authority": "Superintendencia de Banca, Seguros y AFP (SBS) - UIF-Perú"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:15 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / Non-PEP)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000009",
    "fullName": "JUAN CARLOS QUISPE MAMANI",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "includeFormer": true,
    "matches": [],
    "regulation": {
      "framework": "Resolución SBS N° 2660-2015 / Resolución SBS N° 4349-2016 (modificada por Res. SBS N° 00199-2025 y N° 02868-2025)",
      "lookbackYears": 2,
      "authority": "Superintendencia de Banca, Seguros y AFP (SBS) - UIF-Perú"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 7:15 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber or fullName\n.At least one of documentNumber or fullName is required"
}
```

为满足 **PLAFT**（*Prevención del Lavado de Activos y del Financiamiento del Terrorismo*）合规要求，将秘鲁 **DNI**（*Documento Nacional de Identidad*）、**CE**（*Carné de Extranjería*）或**全名**与整合后的秘鲁政治公众人物（PEP）名录进行比对，依据如下：

- **Resolución SBS N° 2660-2015** (*Reglamento de Gestión de Riesgos de Lavado de Activos y del Financiamiento del Terrorismo*)
- **Resolución SBS N° 4349-2016**（经 **Resolución SBS N° 00199-2025** 和 **Resolución SBS N° 02868-2025** 修订），包括 **Anexo Numeral 2** 分类类别（`a` 至 `m`）以及强制性的**离任后 2 年回溯期**（*ex-PEP*）。

---

## SBS Anexo Numeral 2 类别（`a` – `m`）

每条匹配记录都会自动归入 **SBS 第 4349-2016 / 02868-2025 号决议 Anexo Numeral 2** 的相应类别：

| 类别 | 说明（SBS Anexo Numeral 2） |
| :--- | :--- |
| `a` | 共和国总统、副总统、国会议员（*Congresistas*）和安第斯议会议员 |
| `b` | 部长、副部长、秘书长以及国家公共实体的行政负责人 |
| `c` | 大区区长、副区长、大区议员、市长（*Alcaldes*）和市议员（*Regidores*） |
| `d` | 最高法院和高等法院法官、宪法法院法官、JNJ 以及最高/高级检察官 |
| `e` | 宪法自治机构（BCRP、SBS、JNE、ONPE、RENIEC、Contraloría、Defensoría）的负责人和董事会成员 |
| `f` | 武装部队（*Fuerzas Armadas*）和秘鲁国家警察（*PNP*）的将级军官 |
| `g` | 大使、领事和高级外交代表 |
| `h` | 国有企业（FONAFE、Petroperú、Banco de la Nación）的董事会成员、总经理和高级管理人员 |
| `i` | 政党创始人、全国执行委员会（CEN）成员和法定代表人 |
| `j` | 在秘鲁运作的国际组织的高级官员 |
| `k` | 负责公共行政、预算、财务、后勤、国库和政府采购的公职人员 |
| `l` | 密切关系人、合作者以及二等以内的血亲/姻亲 |
| `m` | 须提交宣誓申报（*DDJJ / DJI*）的其他高级公职人员和主管 |

---

## 沙盒测试

在沙盒环境（已启用 `isSandbox`）中使用以下结果固定的测试标识：

| 证件号码 | 类型 | 全名 | 预期结果 |
| :--- | :--- | :--- | :--- |
| `06256217` | `DNI` | `DINA ERCILIA BOLUARTE ZEGARRA` | 现任 PEP（`isPep: true`，类别 `a`、`b`） |
| `10000001` | `DNI` | `GUSTAVO LINO ADRIANZEN OLAYA` | 现任 PEP — 部长会议主席（`isPep: true`，类别 `b`） |
| `10000002` | `DNI` | `EDUARDO SALHUANA CAVIDES` | 现任 PEP — 国会议员（`isPep: true`，类别 `a`） |
| `10000003` | `DNI` | `RAFAEL BERNARDO LOPEZ ALIAGA CAZORLA` | 现任 PEP — 利马市长（`isPep: true`，类别 `c`） |
| `10000004` | `DNI` | `JAVIER AREVALO VELA` | 现任 PEP — 最高法院法官（`isPep: true`，类别 `d`） |
| `10000005` | `DNI` | `JULIO EMILIO VELARDE FLORES` | 现任 PEP — 中央储备银行 BCRP 行长（`isPep: true`，类别 `e`） |
| `10000006` | `DNI` | `VICTOR JOSE ZANABRIA ANGULO` | 现任 PEP — PNP 总司令（`isPep: true`，类别 `f`） |
| `10000007` | `DNI` | `ALBERTO OTAROLA PENARANDA` | 前 PEP（处于 SBS 2 年期限内的 *ex-PEP*：`includeFormer=true` 时为 `isPep: true`、`isFormerPep: true`；`includeFormer=false` 时为 `isPep: false`） |
| `10000009` | `DNI` | `JUAN CARLOS QUISPE MAMANI` | 非 PEP 的无匹配记录（`isPep: false`、`totalMatches: 0`） |
| `001234567` | `CE` | `MARIA FERNANDA GOMEZ PEREZ` | 非 PEP 的外国居民，无匹配（`isPep: false`、`totalMatches: 0`） |
| `90040401` | `DNI` | — | 返回 `404 NotFound` |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/pe/politically-exposed-persons
```

- 查询参数：`documentNumber`、`documentType`、`fullName`、`includeFormer`
