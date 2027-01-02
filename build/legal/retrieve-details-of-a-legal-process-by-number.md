# Retrieve Details of a Legal Process by Number

> Get Rama Judicial process details, parties, and every actuaciones page by idProceso or radicado.
> Canonical docs: https://docs.verifik.co/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso/{processNumber}`

Append a 7-10 digit idProceso or a 20-25 digit radicado as the final path segment.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | 7-10 digit idProceso, or 20-25 digit radicado. Digits only. Example: `90010001`. |

### Example Path Parameters

```json
{
  "processNumber": "90010001"
}
```

### Sample Responses

#### 200 idProceso

Details for a 7-10 digit idProceso.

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

A radicado can match more than one court. Extra courts are in otherInstances.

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

No record found.

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 params

Missing or invalid parameters.

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 source

Source unavailable.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

This endpoint returns the case file for one judicial process: court metadata, parties, and the full actuaciones list. `processNumber` may be the `idProceso` from [judicial processes](/legal/colombian-legal-processes) or [radicado lookup](/legal/colombia-judicial-radicado), or the radicado itself. A radicado that matches more than one court keeps the primary instance in `details`, `subjects`, and `actions`, and lists the other courts in `otherInstances`. Private cases are returned with `esPrivado: true`.

Live calls cost **$0.30** when the lookup succeeds. Failed and not-found lookups are not charged.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/proceso/{processNumber}
```

The response includes every actuaciones page collected for the process, plus `totalActions`, `lastActionDate`, and `lastActionId`. Prefer `idProceso` for later calls.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `processNumber` | string | Yes | Path value: 7-10 digit idProceso or 20-25 digit radicado. | `90010001` |

### Request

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

### Response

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

#### 409 params

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 source

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 timeout

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
}
```

#### 402 credits

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## Sandbox

A sandbox token returns the fixture below and does not deduct credits. Request validation still runs.

| Scenario | Path value | Result |
| --- | --- | --- |
| idProceso fixture | `90010001` | 200 with details, subjects, and actions |
| Radicado fixture | `11001999900120260012300` | 200; some fixtures also include otherInstances |
| Invalid identifier | `12ab` | 409 `MissingParameter` |

### Notes

- `processNumber` is a path segment, not a query parameter.
- Accepted lengths are 7-10 digits or 20-25 digits.
- Unknown identifiers return 404.
- Price: $0.30 per successful live lookup.
- Find an `idProceso` with [judicial processes](/legal/colombian-legal-processes) or [radicado lookup](/legal/colombia-judicial-radicado).
