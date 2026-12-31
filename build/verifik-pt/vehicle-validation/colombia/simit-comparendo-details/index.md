# 🇨🇴 SIMIT - Detalhes comparendo

> Detalhe de um comparendo SIMIT via GET /v2/co/simit/comparendo.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/simit-comparendo-details/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendo`

Este serviço retorna o detalhe de um comparendo SIMIT quando você informa documento, número do comparendo e ID do órgão de trânsito. Complementa o endpoint de lista SIMIT - Multas (GET /v2/co/simit/comparendos).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE, PA, PPT, NIT, RC, TI. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços. Example: `10000001`. |
| `numeroComparendo` | `string` | Yes | — | Número do comparendo SIMIT. Example: `2561200100010000000001`. |
| `idOrganismoTransito` | `string` | Yes | — | ID do órgão de trânsito. Example: `25612100`. |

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
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
  },
  "signature": {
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

### Notas

- Para **listar** comparendos: [SIMIT - Multas](/vehicle-validation/colombia/simit-fines).
- Sandbox: CC `10000001`–`10000010`; `90040401` → 404.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendo
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `numeroComparendo`, `idOrganismoTransito`
