# Colombia — Búsqueda de procesos TYBA

> Busque procesos judiciales TYBA por tipo y número de documento, con detalle opcional de la página.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-tyba-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/tyba/procesos`

Envíe documentType y documentNumber. Opcionales: page, includeDetail, radicado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, NIT, CE, TI, PA, RC, PEP o PPT. |
| `documentNumber` | `string` | Yes | — | Número de documento, máximo 15 caracteres. Example: `10000001`. |
| `page` | `string` | No | — | Página de resultados. Cada página tiene hasta 100 filas. |
| `includeDetail` | `string` | No | — | true o false. Si es true, envíe también radicado para cargar partes y actuaciones. |
| `radicado` | `string` | No | — | Radicado de 23 dígitos que aparece en la página pedida. Example: `05001999900020060014800`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200 encontrado

Procesos encontrados.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 detalle

includeDetail devolvió partes y actuaciones.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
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

No hay procesos en esta página.

```json
{
  "data": {
    "found": false,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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
  "message": "\"documentNumber\" is required"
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

Este endpoint devuelve una página de procesos TYBA para un documento. Las filas privadas se incluyen con `private: true` y no se pueden abrir para detalle. Cuando `includeDetail=true` y `radicado` es una fila pública de esa página, la respuesta también incluye partes y actuaciones. Si ese radicado no está o es privado, `detail` es null.

Las consultas en vivo cuestan **$0.15** cuando la búsqueda tiene éxito. Las consultas fallidas o sin resultado no se cobran.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/tyba/procesos
```

Una página sin filas devuelve HTTP 200 con `found: false`. Los resultados grandes pueden ocupar muchas páginas; pida una página a la vez.

### Encabezados

| Nombre | Valor | Descripción |
| --- | --- | --- |
| Accept | `application/json` | Formato de la respuesta. |
| Authorization | `Bearer <token>` | JWT del cliente. |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `documentType` | string | Sí | CC, NIT, CE, TI, PA, RC, PEP o PPT. | `CC` |
| `documentNumber` | string | Sí | Máximo 15 caracteres. | `10000001` |
| `page` | string | No | Número de página. | `1` |
| `includeDetail` | string | No | true o false. | `true` |
| `radicado` | string | Condicional | Obligatorio cuando includeDetail es true. | `05001999900020060014800` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/tyba/procesos", {
	params: {"documentType":"CC","documentNumber":"10000001"},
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

url = "https://api.verifik.co/v2/co/rama/tyba/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/tyba/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Respuesta

#### 200 encontrado

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 detalle

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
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
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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
  "message": "\"documentNumber\" is required"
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

Sandbox devuelve un proceso público de ejemplo y deja `detail` en null, incluso si `includeDetail=true`.

### Notas

- `documentType` debe ser CC, NIT, CE, TI, PA, RC, PEP o PPT.
- `documentNumber` admite máximo 15 caracteres.
- Precio: $0.15 por consulta en vivo exitosa.
