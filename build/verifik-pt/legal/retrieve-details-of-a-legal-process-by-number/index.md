# 🇨🇴 Colômbia — Detalhe de um processo judicial

> Obtenha o detalhe, as partes e todas as páginas de actuaciones de um processo da Rama Judicial por idProceso ou radicado.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso/{processNumber}`

Acrescente um idProceso de 7-10 dígitos ou um radicado de 20-25 dígitos como último segmento do caminho.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | idProceso de 7-10 dígitos, ou radicado de 20-25 dígitos. Somente dígitos. Example: `90010001`. |

### Example Path Parameters

```json
{
  "processNumber": "90010001"
}
```

### Sample Responses

#### 200 idProceso

Detalhe de um idProceso de 7-10 dígitos.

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

Um radicado pode corresponder a mais de um juízo. Os demais ficam em otherInstances.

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

Nenhum registro encontrado.

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 parâmetros

Parâmetros ausentes ou inválidos.

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 fonte

Fonte indisponível.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

Este endpoint devolve o expediente de um processo judicial: metadados do juízo, partes e a lista completa de actuaciones. `processNumber` pode ser o `idProceso` de [processos judiciais](/verifik-pt/legal/colombian-legal-processes) ou da [consulta por radicado](/verifik-pt/legal/colombia-judicial-radicado), ou o próprio radicado. Se o radicado corresponder a mais de um juízo, a instância principal fica em `details`, `subjects` e `actions`, e os demais juízos vão em `otherInstances`. Casos privados são devolvidos com `esPrivado: true`.

Consultas reais custam **$0.30** quando a busca é bem-sucedida. Falhas e resultados não encontrados não são cobrados.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/proceso/{processNumber}
```

A resposta inclui todas as páginas de actuaciones do processo, além de `totalActions`, `lastActionDate` e `lastActionId`. Prefira `idProceso` nas chamadas seguintes.

### Cabeçalhos

| Parâmetro | Valor | Descrição |
| --- | --- | --- |
| Accept | `application/json` | Formato da resposta. |
| Authorization | `Bearer <token>` | JWT do cliente. |

### Parâmetros

| Parâmetro | Tipo | Obrigatório | Descrição | Exemplo |
| --- | --- | --- | --- | --- |
| `processNumber` | string | Sim | Valor de caminho: idProceso de 7-10 dígitos ou radicado de 20-25 dígitos. | `90010001` |

### Requisição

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

### Resposta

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

#### 409 parâmetros

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 fonte

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 tempo

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
}
```

#### 402 créditos

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## Sandbox

Um token de sandbox devolve o exemplo abaixo e não desconta créditos. A validação da solicitação continua valendo.

| Cenário | Valor do caminho | Resultado |
| --- | --- | --- |
| Exemplo idProceso | `90010001` | 200 com detalhe, partes e actuaciones |
| Exemplo radicado | `11001999900120260012300` | 200; alguns exemplos incluem otherInstances |
| Identificador inválido | `12ab` | 409 `MissingParameter` |

### Observações

- `processNumber` é um segmento de caminho, não um parâmetro de consulta.
- Os comprimentos aceitos são 7-10 dígitos ou 20-25 dígitos.
- Um identificador desconhecido devolve 404.
- Preço: $0.30 por consulta real bem-sucedida.
- Obtenha um `idProceso` com [processos judiciais](/verifik-pt/legal/colombian-legal-processes) ou [consulta por radicado](/verifik-pt/legal/colombia-judicial-radicado).
