# Colombia — Corporaciones SAMAI

> Liste los códigos de corporación SAMAI usados para buscar casos administrativos.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-samai-corporaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/corporaciones`

Sin parámetros de consulta. Use un código devuelto en la búsqueda de procesos SAMAI.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

Catálogo de corporaciones.

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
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

Este endpoint devuelve el catálogo de corporaciones SAMAI como `code` y `name`. Envíe `code` como `corporacion` en la [búsqueda de procesos SAMAI](/verifik-es/legal/colombia-samai-procesos).

Las consultas en vivo cuestan **$0.10** cuando la búsqueda tiene éxito. Las consultas fallidas o sin resultado no se cobran.

### Endpoint

```http
GET https://api.verifik.co/v2/co/samai/corporaciones
```

El catálogo es un arreglo. Un catálogo vacío sigue siendo una respuesta exitosa si la fuente no devuelve filas.

### Encabezados

| Nombre | Valor | Descripción |
| --- | --- | --- |
| Accept | `application/json` | Formato de la respuesta. |
| Authorization | `Bearer <token>` | JWT del cliente. |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| — | — | No | Sin parámetros. | — |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/corporaciones", {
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

url = "https://api.verifik.co/v2/co/samai/corporaciones"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/corporaciones" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Respuesta

#### 200

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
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

Sandbox devuelve una corporación de ejemplo: `1100103` / `Consejo de Estado`.

### Notas

- No hay parámetros de consulta.
- Precio: $0.10 por consulta en vivo exitosa.
- Use el código en la [búsqueda de procesos SAMAI](/verifik-es/legal/colombia-samai-procesos).
