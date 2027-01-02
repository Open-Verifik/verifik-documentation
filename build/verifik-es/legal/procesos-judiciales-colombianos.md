# Colombia — Procesos judiciales

> Lista procesos judiciales en Colombia por documento o por nombre de la parte, con filtros opcionales de despacho y actividad.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/procesos-judiciales-colombianos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Busque procesos de la Rama Judicial con uno de dos grupos: documentType + documentNumber, o name + personType.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Conditional | — | CC o NIT. Obligatorio con documentNumber. |
| `documentNumber` | `string` | Conditional | — | Número de documento o NIT. Obligatorio con documentType. Example: `10000001`. |
| `name` | `string` | Conditional | — | Nombre de la parte, mínimo 3 caracteres. Obligatorio con personType. No lo envíe con el grupo de documento. Example: `Mateo Verifik`. |
| `personType` | `string` | Conditional | — | nat para persona natural, jur para persona jurídica. Obligatorio con name. |
| `courtCode` | `string` | No | — | Filtro opcional por código de despacho. Example: `110019999001`. |
| `onlyActive` | `string` | No | — | true o false. Si es true, solo procesos activos. |
| `page` | `string` | No | — | Página de resultados. Solo dígitos. Example: `1`. |
| `activeWithinDays` | `string` | No | — | Conserva procesos cuya última actuación está dentro de estos días. Example: `30`. |

Envíe documentType + documentNumber, o name + personType. Filtros opcionales: courtCode, onlyActive, page, activeWithinDays.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

Procesos encontrados.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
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

No hubo coincidencias. La lista está vacía.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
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

Parámetros faltantes, mezclados o inválidos.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 nombre

No se pudo resolver el nombre de la parte a partir del documento.

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 demasiado amplio

El nombre coincide con más registros de los que la búsqueda judicial devuelve.

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

Este endpoint lista procesos judiciales de una persona o empresa. Use el grupo de documento cuando tenga CC o NIT. Use el grupo de nombre cuando ya conozca el nombre de la parte. Continúe con `idProceso` o `llaveProceso` en [detalles del proceso](/verifik-es/legal/recuperar-detalles-proceso-legal-por-numero).

Las consultas en vivo cuestan **$0.30** cuando la búsqueda tiene éxito. Las consultas fallidas o sin resultado no se cobran.

## Opciones de entrada

Envíe solo un grupo de opciones. No combine los grupos en la misma solicitud.

### Opción A: documento

- `documentType`: `CC` o `NIT`
- `documentNumber`

### Opción B: nombre

- `name` (mínimo 3 caracteres)
- `personType`: `nat` o `jur`

### Filtros opcionales, válidos con cualquiera de las dos opciones

- `courtCode`, `onlyActive`, `page`, `activeWithinDays`

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/procesos
```

Una llamada exitosa devuelve el sujeto consultado, la lista de procesos y la paginación. Una lista vacía sigue siendo HTTP 200. Si el documento no se puede resolver a un nombre, la API responde 409 `name_lookup_failed` en lugar de una lista vacía.

### Encabezados

| Nombre | Valor | Descripción |
| --- | --- | --- |
| Accept | `application/json` | Formato de la respuesta. |
| Authorization | `Bearer <token>` | JWT del cliente. |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `documentType` | string | Condicional | CC o NIT. Úselo con documentNumber. | `CC` |
| `documentNumber` | string | Condicional | Número de documento de la opción A. | `10000001` |
| `name` | string | Condicional | Nombre de la parte para la opción B, mínimo 3 caracteres. | `Mateo Verifik` |
| `personType` | string | Condicional | nat o jur. Obligatorio con name. | `nat` |
| `courtCode` | string | No | Filtro opcional de despacho. | `110019999001` |
| `onlyActive` | string | No | true o false. | `true` |
| `page` | string | No | Número de página. | `1` |
| `activeWithinDays` | string | No | Ventana en días de la última actuación. | `30` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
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

url = "https://api.verifik.co/v2/co/rama/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Respuesta

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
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
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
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
  "message": "missing documentType, documentNumber"
}
```

#### 409 nombre

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 demasiado amplio

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

#### 409 fuente

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 tiempo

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

Un token de sandbox devuelve el ejemplo siguiente y no descuenta créditos. La validación de la solicitud sí se aplica.

| Escenario | Parámetros | Resultado |
| --- | --- | --- |
| Lista de ejemplo | `documentType=CC` y `documentNumber=10000001` | 200 con una lista de muestra |
| Grupo de nombre | `name=Mateo Verifik` y `personType=nat` | 200 de ejemplo |
| Sin grupo | Omita ambos grupos | 409 `MissingParameter` |

### Notas

- Envíe solo un grupo de entrada. Mezclar documento y nombre devuelve 409.
- `documentType` debe ser `CC` o `NIT`.
- Si no hay coincidencias, la respuesta es HTTP 200 con `list: []`.
- Use `idProceso` en [detalles del proceso](/verifik-es/legal/recuperar-detalles-proceso-legal-por-numero).
- Precio: $0.30 por consulta en vivo exitosa.
