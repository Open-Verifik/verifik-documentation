# SIMIT - Detalles de comparendo

> Obtén información detallada de un comparendo SIMIT específico mediante GET /v2/co/simit/comparendo.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/simit-comparendo-detalles/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendo`

El servicio de Detalles de comparendo SIMIT devuelve información detallada de un comparendo cuando proporciona el documento, el número de comparendo y el identificador del organismo de tránsito. Complementa el endpoint de listado SIMIT - Multas (GET /v2/co/simit/comparendos), que devuelve todos los comparendos de una persona.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores válidos: CC, CE, PA, PPT, NIT, RC, TI. |
| `documentNumber` | `string` | Yes | — | Número de documento a consultar, sin espacios ni puntos. Example: `10000001`. |
| `numeroComparendo` | `string` | Yes | — | Número de comparendo SIMIT. Example: `2561200100010000000001`. |
| `idOrganismoTransito` | `string` | Yes | — | Identificador del organismo de tránsito en SIMIT. Example: `25612100`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001",
  "numeroComparendo": "2561200100010000000001",
  "idOrganismoTransito": "25612100"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "documentType": "CC",
    "documentNumber": "10000001",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "\"numeroComparendo\" is required"
}
```

### Notas

- Para **listar** todos los comparendos de un documento, use **`GET /v2/co/simit/comparendos`** ([SIMIT - Multas](/verifik-es/validacion-vehiculos/colombia/multas-simit)).
- **Sandbox:** `documentNumber` **`10000001`**–**`10000010`** con comparendo/organismo coincidentes; **`90040401`** → **404**.
- La **disponibilidad** del portal SIMIT y el manejo de **captcha** dependen del entorno.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendo
```

- Query params: `documentType`, `documentNumber`, `numeroComparendo`, `idOrganismoTransito`
