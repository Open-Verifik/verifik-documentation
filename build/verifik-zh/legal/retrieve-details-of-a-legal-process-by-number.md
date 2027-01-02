# 🇨🇴 哥伦比亚 — 司法程序详情

> 通过 idProceso 或 radicado 获取 Rama Judicial 案件详情、当事人以及全部诉讼行为页。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso/{processNumber}`

在路径末尾加上 7 至 10 位 idProceso，或 20 至 25 位 radicado。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | 7 至 10 位 idProceso，或 20 至 25 位 radicado。仅数字。 Example: `90010001`. |

### Example Path Parameters

```json
{
  "processNumber": "90010001"
}
```

### Sample Responses

#### 200 idProceso

7 至 10 位 idProceso 的详情。

```json
{
  "data": {
    "processNumber": "90010001",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 radicado

一个 radicado 可能对应多个法院，其余结果在 otherInstances 中。

```json
{
  "data": {
    "processNumber": "11001999900120260012300",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001",
    "otherInstances": [
      {
        "processNumber": "90010002",
        "idProceso": "90010002",
        "details": {
          "claseProceso": "Ejecutivo",
          "contenidoRadicacion": "DEMANDA",
          "despacho": "TRIBUNAL SUPERIOR DEMO",
          "esPrivado": true,
          "fechaConsulta": "2027-01-02T08:00:00.00",
          "fechaProceso": "2026-01-15T00:00:00",
          "idConexion": "180",
          "idRegProceso": "123456",
          "llaveProceso": "11001999900120260012300",
          "ponente": "JUZGADO CIVIL DEL CIRCUITO",
          "recurso": "Sin Tipo de Recurso",
          "subclaseProceso": "Sin Subclase de Proceso",
          "tipoProceso": "Declarativo",
          "ubicacion": "Despacho",
          "ultimaActualizacion": "2026-11-20T18:27:25.95"
        },
        "subjects": [],
        "actions": [],
        "totalActions": 0,
        "lastActionDate": null,
        "lastActionId": null
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

未找到记录。

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 参数

参数缺失或无效。

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 数据源

数据源不可用。

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

该端点返回单个法院案件的法院信息、当事人和完整诉讼行为列表。`processNumber` 可以是[司法程序](/verifik-zh/legal/colombian-legal-processes)或 [radicado 查询](/verifik-zh/legal/colombia-judicial-radicado)返回的 `idProceso`，也可以是 radicado 本身。若 radicado 对应多个法院，主案件保留在 `details`、`subjects` 和 `actions` 中，其余法院列在 `otherInstances`。不公开案件会带 `esPrivado: true` 返回。

正式查询成功时收取 **$0.30**。失败或未找到结果的查询不收费。

### 端点

```http
GET https://api.verifik.co/v2/co/rama/proceso/{processNumber}
```

响应包含该案件收集到的全部诉讼行为页，以及 `totalActions`、`lastActionDate` 和 `lastActionId`。后续调用请优先使用 `idProceso`。

### 请求头

| 参数 | 值 | 说明 |
| --- | --- | --- |
| Accept | `application/json` | 响应格式。 |
| Authorization | `Bearer <token>` | 客户端 JWT。 |

### 参数

| 参数 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `processNumber` | string | 是 | 路径值：7 至 10 位 idProceso 或 20 至 25 位 radicado。 | `90010001` |

### 请求

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/proceso/90010001", {
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/rama/proceso/90010001"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/proceso/90010001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### 响应

#### 200 idProceso

```json
{
  "data": {
    "processNumber": "90010001",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 radicado

```json
{
  "data": {
    "processNumber": "11001999900120260012300",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001",
    "otherInstances": [
      {
        "processNumber": "90010002",
        "idProceso": "90010002",
        "details": {
          "claseProceso": "Ejecutivo",
          "contenidoRadicacion": "DEMANDA",
          "despacho": "TRIBUNAL SUPERIOR DEMO",
          "esPrivado": true,
          "fechaConsulta": "2027-01-02T08:00:00.00",
          "fechaProceso": "2026-01-15T00:00:00",
          "idConexion": "180",
          "idRegProceso": "123456",
          "llaveProceso": "11001999900120260012300",
          "ponente": "JUZGADO CIVIL DEL CIRCUITO",
          "recurso": "Sin Tipo de Recurso",
          "subclaseProceso": "Sin Subclase de Proceso",
          "tipoProceso": "Declarativo",
          "ubicacion": "Despacho",
          "ultimaActualizacion": "2026-11-20T18:27:25.95"
        },
        "subjects": [],
        "actions": [],
        "totalActions": 0,
        "lastActionDate": null,
        "lastActionId": null
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 参数

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 数据源

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 超时

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
}
```

#### 402 额度

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## 沙盒

沙盒令牌返回下方固定样例，不扣减额度。请求校验仍然生效。

| 场景 | 路径值 | 结果 |
| --- | --- | --- |
| idProceso 样例 | `90010001` | 200，含详情、当事人和诉讼行为 |
| radicado 样例 | `11001999900120260012300` | 200；部分样例包含 otherInstances |
| 无效标识 | `12ab` | 409 `MissingParameter` |

### 备注

- `processNumber` 是路径片段，不是查询参数。
- 接受的长度为 7 至 10 位，或 20 至 25 位。
- 未知标识返回 404。
- 价格：每次成功的正式查询 $0.30。
- 可通过[司法程序](/verifik-zh/legal/colombian-legal-processes)或 [radicado 查询](/verifik-zh/legal/colombia-judicial-radicado)获得 `idProceso`。
