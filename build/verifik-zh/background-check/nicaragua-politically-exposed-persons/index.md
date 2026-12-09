# 尼加拉瓜 — 政治公众人物（PEP）筛查

> 在尼加拉瓜官方政治公众人物名册中用公民身份证号或全名筛查。遵循 FATF 建议 12 与本国反洗钱规则，并包含 5 年回溯窗口。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/nicaragua-politically-exposed-persons/

在 **尼加拉瓜** 用 **公民身份证号**（`documentNumber`）或 **法定全名**（`fullName`）对照官方政治公众人物（PEP）名册筛查。筛查遵循 **FATF 建议 12** 以及下列本国反洗钱框架，并对已结束的公职保留 **5 年回溯窗口**。

- **依据：** Ley N° 977 Contra el Lavado de Activos, el Financiamiento al Terrorismo y el Financiamiento a la Proliferación de Armas
- **主管机关：** Unidad de Análisis Financiero (UAF Nicaragua) / Contraloría General de la República
- **主要来源：** Asamblea Nacional de la República de Nicaragua / Contraloría General / OpenSanctions PEP (NI)（`https://www.asamblea.gob.ni`）

- 本国 PEP 的客户开户与强化尽职调查。
- 任期开始、变更或结束时的定期复筛。
- 尚未取得本国证件号码时按姓名检索。

---

## API 参考

### 端点

```http
GET https://api.verifik.co/v2/ni/politically-exposed-persons
```

成功调用返回 `country`、`jurisdiction`、`documentType`、`documentNumber`、`fullName`、`isPEP`、`isActivePep`、`isFormerPep`、`totalMatches`、`matchCount`、`categories`、`includeFormer`、`lookbackYears`（5）、`matches`、`checkedSources`、`regulation` 和 `dateTime`。每条匹配包含 `position`、`entity`、`category`、`categoryDescription`、`status`（`ACTIVE` 或 `FORMER_PEP`）、`source` 和 `sourceUrl`。根对象上的判定字段是 `isPEP`。每条匹配使用 `isPep`。不是 PEP 时同样返回 HTTP 200，`isPEP` 为 false，`totalMatches` 为 0。

### 请求头

| 名称 | 值 |
| :--- | :--- |
| `Accept` | `application/json` |
| `Authorization` | `Bearer <your_token>` |

### 参数

| 名称 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `documentNumber` | string | 条件 | 公民身份证号。3 到 40 个字符。省略 `fullName` 时必填。别名：`id`、`dni`、`cedula`。示例：`NI-0011111450001A`。 |
| `fullName` | string | 条件 | 法定全名，3 到 160 个字符。省略 `documentNumber` 时必填。别名：`name`。示例：`JOSE DANIEL ORTEGA SAAVEDRA`。 |
| `documentType` | string | 否 | 证件类型，2 到 20 个字符。默认值为 `CEDULA`，并在响应中原样返回。 |
| `includeFormer` | boolean | 否 | 包含在 5 年回溯窗口内结束任期的公职人员。默认值为 `true`。传入 `false` 时只保留 `ACTIVE` 职务。若只命中前公职人员，则 `isPEP` 为 false，`matches` 为空数组。 |

---

## PEP 分类

每条匹配会根据职务名称归入下列分类之一：

| 分类 | 说明 |
| :--- | :--- |
| `HEAD_OF_STATE_OR_GOVERNMENT` | 国家元首、政府首脑或内阁行政当局 |
| `SENIOR_EXECUTIVE` | 行政部门高级官员或内阁部长 |
| `LEGISLATIVE` | 国家议会或立法机关成员 |
| `JUDICIAL_OR_OVERSIGHT` | 高级司法、宪法或最高审计监督机构 |
| `DIPLOMATIC_MILITARY_OR_CENTRAL_BANK` | 高级外交、军事或中央银行官员 |
| `PUBLIC_OFFICIAL_PEP` | 符合 FATF 建议 12 的政治公众人物 |

---

### 请求

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/ni/politically-exposed-persons",
  params: {
    documentType: "CEDULA",
    documentNumber: "NI-0011111450001A",
    includeFormer: true,
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/ni/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "CEDULA",
    "documentNumber": "NI-0011111450001A",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/ni/politically-exposed-persons?documentType=CEDULA&documentNumber=NI-0011111450001A&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### 响应

#### 200（PEP 命中）

```json
{
  "data": {
    "country": "NI",
    "jurisdiction": "Nicaragua",
    "documentType": "CEDULA",
    "documentNumber": "NI-0011111450001A",
    "fullName": "JOSE DANIEL ORTEGA SAAVEDRA",
    "isPEP": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "matchCount": 1,
    "categories": [
      "HEAD_OF_STATE_OR_GOVERNMENT"
    ],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [
      {
        "id": "sandbox-pep-ni-active",
        "fullName": "JOSE DANIEL ORTEGA SAAVEDRA",
        "aliases": [],
        "country": "NI",
        "countries": [
          "NI"
        ],
        "documentNumber": "NI-0011111450001A",
        "birthDate": null,
        "position": "PRESIDENTE DE LA REPÚBLICA DE NICARAGUA",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE NICARAGUA",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2007-01-10",
        "endDate": null,
        "lastSeen": "2026-11-27",
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": true,
        "score": 100,
        "matchType": "identifier",
        "dataset": "peps",
        "source": "Asamblea Nacional de la República de Nicaragua / Contraloría General / OpenSanctions PEP (NI)",
        "sourceUrl": "https://www.asamblea.gob.ni"
      }
    ],
    "checkedSources": [
      "ASAMBLEA_NACIONAL_NI",
      "CGR_NICARAGUA",
      "OPENSANCTIONS_PEP_NI"
    ],
    "regulation": {
      "framework": "Ley N° 977 Contra el Lavado de Activos, el Financiamiento al Terrorismo y el Financiamiento a la Proliferación de Armas",
      "lookbackYears": 5,
      "authority": "Unidad de Análisis Financiero (UAF Nicaragua) / Contraloría General de la República"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200（未命中）

```json
{
  "data": {
    "country": "NI",
    "jurisdiction": "Nicaragua",
    "documentType": "CEDULA",
    "documentNumber": "55555555",
    "fullName": "JUAN CARLOS CIUDADANO NO PEP",
    "isPEP": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "matchCount": 0,
    "categories": [],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [],
    "checkedSources": [
      "ASAMBLEA_NACIONAL_NI",
      "CGR_NICARAGUA",
      "OPENSANCTIONS_PEP_NI"
    ],
    "regulation": {
      "framework": "Ley N° 977 Contra el Lavado de Activos, el Financiamiento al Terrorismo y el Financiamiento a la Proliferación de Armas",
      "lookbackYears": 5,
      "authority": "Unidad de Análisis Financiero (UAF Nicaragua) / Contraloría General de la República"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404（沙盒未找到）

```json
{
  "code": "NotFound",
  "message": "404:NotFound"
}
```

#### 409（缺少参数）

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or fullName must be provided."
}
```

---

## 沙盒探测

账户处于沙盒模式时，下列取值是确定的：

| 证件号码 | 全名 | includeFormer | 结果 |
| :--- | :--- | :--- | :--- |
| `NI-0011111450001A` | `JOSE DANIEL ORTEGA SAAVEDRA` | `true` | 在任 PEP（`isPEP` 为 true，分类 `HEAD_OF_STATE_OR_GOVERNMENT`） |
| `10000001` | `JOSE DANIEL ORTEGA SAAVEDRA` | `true` | 在任 PEP（与证件 `10000001` 相同的夹具） |
| `10000002` | `PEP FORMER MINISTER` | `true` | `includeFormer` 为 true 时的前 PEP（`isFormerPep` 为 true） |
| `10000002` | `PEP FORMER MINISTER` | `false` | `includeFormer` 为 false 时的未命中 |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | 非 PEP（`isPEP` 为 false，`totalMatches` 为 0） |
| `99999404` | `—` | `true` | 404 `NotFound`（仅沙盒探测） |

---

### 备注

- 发送 `documentNumber` 或 `fullName`。证件别名是 `id`、`dni` 和 `cedula`。姓名别名是 `name`。若都没有，API 返回 409 `MissingParameter`，消息为 `Either documentNumber or fullName must be provided.`
- `includeFormer` 默认为 true。5 年窗口内的前公职人员返回 `status` `FORMER_PEP`、`isFormerPep` true 和 `isPEP` true。`false` 会去掉这些记录，只保留在任职务。
- `documentType` 默认为 `CEDULA`。响应中的 `jurisdiction` 是名册标签 `Nicaragua`。`regulation.lookbackYears` 为 5。
- 沙盒在任命中：证件 `NI-0011111450001A` 或姓名 `JOSE DANIEL ORTEGA SAAVEDRA`，以及证件 `10000001`。前公职：证件 `10000002`，或姓名包含 `PEP FORMER`、`EX MINISTRO` 或 `FORMER MINISTER`。未命中：证件 `55555555` 与姓名 `JUAN CARLOS CIUDADANO NO PEP`。证件号码包含 `99999404`，或姓名包含 `NOTFOUND`，在沙盒中返回 404。生产环境未命中是 HTTP 200 且 `isPEP` 为 false，不是 404。
- 此路径只筛查尼加拉瓜（`NI`）。跨境搜索请使用[全球 PEP](/verifik-zh/background-check/world-politically-exposed-persons)。
- `checkedSources` 列出本次法域查阅的名册键。`regulation.framework` 和 `regulation.authority` 标明随结果返回的反洗钱依据。
