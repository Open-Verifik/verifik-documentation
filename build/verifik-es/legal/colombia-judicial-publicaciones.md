# Colombia — Publicaciones judiciales

> Liste publicaciones procesales de la Rama Judicial por rango de fechas, despacho, lugar, categoría o radicado.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-judicial-publicaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/publicaciones`

fromDate y toDate son obligatorios. Filtros opcionales: courtCode, department, city, category, radicado, page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | Fecha inicial, YYYY-MM-DD. Example: `2026-12-01`. |
| `toDate` | `string` | Yes | — | Fecha final, YYYY-MM-DD. Example: `2026-12-05`. |
| `courtCode` | `string` | No | — | Código de despacho de 12 dígitos, opcional. Example: `520013110004`. |
| `department` | `string` | No | — | Filtro opcional de departamento. Example: `NARIÑO`. |
| `city` | `string` | No | — | Filtro opcional de ciudad. Example: `PASTO`. |
| `category` | `string` | No | — | Nombre de categoría o id numérico, opcional. Example: `Edictos`. |
| `radicado` | `string` | No | — | Radicado de 23 dígitos, opcional. Acota el despacho y conserva las publicaciones coincidentes. Example: `11001999900120260012300`. |
| `page` | `string` | No | — | Página de resultados. Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-12-01",
  "toDate": "2026-12-05",
  "courtCode": "520013110004"
}
```

### Sample Responses

#### 200 encontrado

Publicaciones encontradas.

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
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

No hubo publicaciones.

```json
{
  "data": {
    "found": false,
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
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
  "message": "\"fromDate\" is required"
}
```

#### 409 categoría

Categoría desconocida.

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

Este endpoint lista publicaciones procesales. Cada fila puede incluir un id estable, categoría, despacho, fecha, enlaces a documentos y referencias de proceso leídas del PDF adjunto. El detalle y el PDF se completan para las primeras 10 publicaciones de la página.

Las consultas en vivo cuestan **$0.10** cuando la búsqueda tiene éxito. Las consultas fallidas o sin resultado no se cobran.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/publicaciones
```

Si no hay publicaciones, la respuesta es HTTP 200 con `found: false`. Una categoría desconocida devuelve 409 `unknown_category`.

### Encabezados

| Nombre | Valor | Descripción |
| --- | --- | --- |
| Accept | `application/json` | Formato de la respuesta. |
| Authorization | `Bearer <token>` | JWT del cliente. |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `fromDate` | string | Sí | YYYY-MM-DD. | `2026-12-01` |
| `toDate` | string | Sí | YYYY-MM-DD. | `2026-12-05` |
| `courtCode` | string | No | Código de despacho de 12 dígitos. | `520013110004` |
| `department` | string | No | Nombre del departamento. | `NARIÑO` |
| `city` | string | No | Nombre de la ciudad. | `PASTO` |
| `category` | string | No | Nombre o id de categoría. | `Edictos` |
| `radicado` | string | No | Radicado de 23 dígitos. | `11001999900120260012300` |
| `page` | string | No | Número de página. | `1` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/publicaciones", {
	params: {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"},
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

url = "https://api.verifik.co/v2/co/rama/publicaciones"
params = {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/publicaciones?fromDate=2026-12-01&toDate=2026-12-05&courtCode=520013110004" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Respuesta

#### 200 encontrado

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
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
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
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
  "message": "\"fromDate\" is required"
}
```

#### 409 categoría

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

Sandbox devuelve una publicación de ejemplo y no consulta la fuente. `fromDate` y `toDate` siguen siendo obligatorios.

### Notas

- Las fechas deben ser YYYY-MM-DD.
- Entre las categorías conocidas están Edictos, Notificaciones por Estados, Sentencias y Traslados especiales y ordinarios.
- Un radicado de 23 dígitos puede enviarse sin courtCode; se usan los primeros 12 dígitos como despacho.
- Precio: $0.10 por consulta en vivo exitosa.
