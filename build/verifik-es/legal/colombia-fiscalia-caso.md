# Colombia — Consulta de caso de la Fiscalía

> Consulte un caso público de la Fiscalía por número de noticia criminal.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-fiscalia-caso/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fiscalia/caso`

Envíe registrationNumber con 21 o 23 dígitos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `registrationNumber` | `string` | Yes | — | Número de noticia criminal, 21 o 23 dígitos. Example: `11001999900020260012345`. |

### Example Query

```json
{
  "registrationNumber": "11001999900020260012345"
}
```

### Sample Responses

#### 200

Caso público encontrado.

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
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

No se encontró el registro.

```json
{
  "code": "NotFound",
  "message": "not_found"
}
```

#### 409 parámetros

Parámetros faltantes o inválidos.

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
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

Este endpoint devuelve un caso penal público: estado, etapa, ley, despacho, unidad, ubicación, delitos y actuaciones. Los casos que no están disponibles al público devuelven 404 sin campos del caso.

Las consultas en vivo cuestan **$0.10** cuando la búsqueda tiene éxito. Las consultas fallidas o sin resultado no se cobran.

### Endpoint

```http
GET https://api.verifik.co/v2/co/fiscalia/caso
```

Una coincidencia pública devuelve el registro del caso. Un caso inexistente o reservado devuelve 404 `not_found`.

### Encabezados

| Nombre | Valor | Descripción |
| --- | --- | --- |
| Accept | `application/json` | Formato de la respuesta. |
| Authorization | `Bearer <token>` | JWT del cliente. |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `registrationNumber` | string | Sí | 21 o 23 dígitos. | `11001999900020260012345` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fiscalia/caso", {
	params: {"registrationNumber":"11001999900020260012345"},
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

url = "https://api.verifik.co/v2/co/fiscalia/caso"
params = {"registrationNumber":"11001999900020260012345"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/fiscalia/caso?registrationNumber=11001999900020260012345" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Respuesta

#### 200

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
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
  "message": "not_found"
}
```

#### 409 parámetros

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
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
| Ejemplo | `registrationNumber=11001999900020260012345` | 200 con un caso de muestra |
| No encontrado | `registrationNumber=11001999900020260012404` | 404 porque el ejemplo de sandbox termina en 404 |
| Longitud inválida | `registrationNumber=123` | 409 `MissingParameter` |

### Notas

- `registrationNumber` debe tener 21 o 23 dígitos.
- Los casos reservados devuelven el mismo 404 que un caso inexistente.
- Precio: $0.10 por consulta en vivo exitosa.
