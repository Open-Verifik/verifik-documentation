# Colombia — Búsqueda de procesos SAMAI

> Busque casos administrativos públicos de SAMAI por radicado de 23 dígitos y código de corporación.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-samai-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/procesos`

Envíe radicado y corporacion. page es opcional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | Radicado de 23 dígitos. Example: `11001999900020260022300`. |
| `corporacion` | `string` | Yes | — | Código de corporación, 4-12 dígitos, del catálogo SAMAI. Example: `1100103`. |
| `page` | `string` | No | — | Página de resultados. El tamaño de página es 10. |

### Example Query

```json
{
  "radicado": "11001999900020260022300",
  "corporacion": "1100103"
}
```

### Sample Responses

#### 200

Casos administrativos encontrados.

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

No se encontró el registro.

```json
{
  "code": "NotFound",
  "message": "No registra información en SAMAI."
}
```

#### 409 parámetros

Parámetros faltantes o inválidos.

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 consulta inválida

La fuente rechazó la consulta.

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

Este endpoint busca casos administrativos públicos. Obtenga `corporacion` en [corporaciones SAMAI](/verifik-es/legal/colombia-samai-corporaciones). La respuesta incluye despacho, partes, clase, asunto, fecha de ingreso y la marca de privado. No se devuelven actuaciones.

Las consultas en vivo cuestan **$0.10** cuando la búsqueda tiene éxito. Las consultas fallidas o sin resultado no se cobran.

### Endpoint

```http
GET https://api.verifik.co/v2/co/samai/procesos
```

Una coincidencia devuelve `found: true` y hasta 10 procesos por página. Sin coincidencias devuelve 404.

### Encabezados

| Nombre | Valor | Descripción |
| --- | --- | --- |
| Accept | `application/json` | Formato de la respuesta. |
| Authorization | `Bearer <token>` | JWT del cliente. |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `radicado` | string | Sí | Radicado de 23 dígitos. | `11001999900020260022300` |
| `corporacion` | string | Sí | Código de corporación de 4-12 dígitos. | `1100103` |
| `page` | string | No | Número de página. | `1` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/procesos", {
	params: {"radicado":"11001999900020260022300","corporacion":"1100103"},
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

url = "https://api.verifik.co/v2/co/samai/procesos"
params = {"radicado":"11001999900020260022300","corporacion":"1100103"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/procesos?radicado=11001999900020260022300&corporacion=1100103" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Respuesta

#### 200

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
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
  "message": "No registra información en SAMAI."
}
```

#### 409 parámetros

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 consulta inválida

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

| Escenario | Parámetros | Resultado |
| --- | --- | --- |
| Ejemplo | `radicado=11001999900020260022300` y `corporacion=1100103` | 200 con un caso de muestra |
| Radicado inválido | `radicado=123` | 409 `MissingParameter` |

### Notas

- `radicado` y `corporacion` son obligatorios.
- No se incluyen actuaciones.
- Precio: $0.10 por consulta en vivo exitosa.
- Liste los códigos en [corporaciones SAMAI](/verifik-es/legal/colombia-samai-corporaciones).
