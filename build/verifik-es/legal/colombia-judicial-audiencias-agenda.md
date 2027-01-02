# Colombia — Agenda de audiencias judiciales

> Liste la agenda de un despacho de la Rama Judicial para un rango de fechas.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-judicial-audiencias-agenda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/audiencias/agenda`

Envíe fromDate, toDate y un courtCode de 12 dígitos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | Fecha inicial, YYYY-MM-DD. Example: `2026-11-01`. |
| `toDate` | `string` | Yes | — | Fecha final, YYYY-MM-DD. Example: `2026-11-30`. |
| `courtCode` | `string` | Yes | — | Código de despacho de 12 dígitos. Example: `110019999001`. |
| `page` | `string` | No | — | Página de resultados. El tamaño de página es 20. Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-11-01",
  "toDate": "2026-11-30",
  "courtCode": "110019999001"
}
```

### Sample Responses

#### 200 encontrado

Audiencias encontradas.

```json
{
  "data": {
    "found": true,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
      "total": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 vacío

No hubo audiencias.

```json
{
  "data": {
    "found": false,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [],
    "pagination": {
      "page": 1,
      "total": 0
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 parámetros

Parámetros faltantes o inválidos.

```json
{
  "code": "MissingParameter",
  "message": "\"courtCode\" is required"
}
```

#### 409 fuente

Fuente no disponible.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 créditos

Créditos insuficientes.

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

Este endpoint lista audiencias de un despacho y un rango de fechas. Cada audiencia puede incluir estado, horario, sala y enlaces públicos de ingreso o grabación cuando la fuente los entrega. Se omiten los datos de contacto del solicitante. Para un solo caso, use [audiencias por radicado](/verifik-es/legal/colombia-judicial-audiencias).

Las consultas en vivo cuestan **$0.10** cuando la búsqueda tiene éxito. Las consultas fallidas o sin resultado no se cobran.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/audiencias/agenda
```

Si no hay audiencias, la respuesta es HTTP 200 con `found: false`.

### Encabezados

| Nombre | Valor | Descripción |
| --- | --- | --- |
| Accept | `application/json` | Formato de la respuesta. |
| Authorization | `Bearer <token>` | JWT del cliente. |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `fromDate` | string | Sí | YYYY-MM-DD | `2026-11-01` |
| `toDate` | string | Sí | YYYY-MM-DD | `2026-11-30` |
| `courtCode` | string | Sí | Código de despacho de 12 dígitos. | `110019999001` |
| `page` | string | No | Número de página. | `1` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/audiencias/agenda", {
	params: {"fromDate":"2026-11-01","toDate":"2026-11-30","courtCode":"110019999001"},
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

url = "https://api.verifik.co/v2/co/rama/audiencias/agenda"
params = {"fromDate":"2026-11-01","toDate":"2026-11-30","courtCode":"110019999001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/audiencias/agenda?fromDate=2026-11-01&toDate=2026-11-30&courtCode=110019999001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Respuesta

#### 200 encontrado

```json
{
  "data": {
    "found": true,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
      "total": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 vacío

```json
{
  "data": {
    "found": false,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [],
    "pagination": {
      "page": 1,
      "total": 0
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 parámetros

```json
{
  "code": "MissingParameter",
  "message": "\"courtCode\" is required"
}
```

#### 409 fuente

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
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

Un token de sandbox devuelve el ejemplo siguiente y no descuenta créditos. La validación de la solicitud sí se aplica.

Sandbox devuelve una audiencia de ejemplo. Los parámetros obligatorios de fecha y despacho sí se validan.

### Notas

- `courtCode` debe tener 12 dígitos.
- Las fechas deben ser YYYY-MM-DD.
- Precio: $0.10 por consulta en vivo exitosa.
- Audiencias de un caso: [audiencias por radicado](/verifik-es/legal/colombia-judicial-audiencias).
