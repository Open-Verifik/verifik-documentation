# RUNT — Carteira de motorista (Basic)

> Consulte a CNH no RUNT em /v3/co/runt/conductor. primerApellido é obrigatório. Tarifa Basic.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-drivers-license-basic/

### Endpoint

**GET** `https://api.verifik.co/v3/co/runt/conductor`

Mesma consulta que Premium v2 (GET /v2/co/runt/conductor), no preço Basic do condutor. primerApellido é obrigatório (mínimo de 2 caracteres) para todos os tipos, inclusive TI. Sem o campo: 409 MissingParameter. Este endpoint não busca o sobrenome e não soma o preço do RUI.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, TI, CE, PA, PPT. TI é a tarjeta de identidad. |
| `documentNumber` | `string` | Yes | — | Número sem espaços. Example: `123456789`. |
| `primerApellido` | `string` | Yes | — | Primeiro sobrenome (mínimo de 2 caracteres), inclusive para TI. Example: `GARCIA`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "primerApellido": "GARCIA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "TI",
    "documentNumber": "1002003001",
    "fullName": "ANA MARIA EJEMPLO FICTICIO",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "A2",
        "status": "ACTIVA",
        "dueDate": "01/06/2034",
        "expeditionDate": "01/06/2024"
      }
    ]
  },
  "signature": {
    "dateTime": "January 15, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/co/runt/conductor
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `primerApellido`
