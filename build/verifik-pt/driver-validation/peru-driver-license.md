# Carteira de motorista (Peru)

> Consulte carteiras de motorista peruanas por DNI via GET /v2/pe/driver-license. Retorna categoria, status, validade, restrições e detalhes de emissão quando disponíveis nos registros oficiais.
> Canonical docs: https://docs.verifik.co/verifik-pt/driver-validation/peru-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/driver-license`

Consulta uma carteira de motorista peruana por DNI (categoria, status, validade, restrições, etc.).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor: DNI. |
| `documentNumber` | `string` | Yes | — | Número DNI (6–8 dígitos). Example: `10000001`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000001",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "hasLicensesA": true,
    "hasProcedureInProgress": false,
    "hasProcedureInProgressA": false,
    "hasProcedureInProgressB": false,
    "licenses": [
      {
        "licenseNumber": "R10000001",
        "licenseCategory": "A IIb",
        "licenseStatus": "Vigente",
        "expirationDate": "14/12/2027",
        "restrictions": "SIN RESTRICCIONES"
      }
    ],
    "procedures": [
      {
        "procedure": "Revalidación",
        "category": "A IIb",
        "status": "Vigente"
      }
    ],
    "regulatoryCourses": [
      {
        "hours": 6
      }
    ],
    "tickets": [],
    "sanctions": null
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

### Notas

- Apenas `documentType=DNI` é suportado.
- `hasProcedureInProgress` é `true` quando `hasProcedureInProgressA` ou `hasProcedureInProgressB` indica um trâmite de habilitação em andamento.
- Em **modo sandbox**: `documentNumber` **10000001**–**10000010**; `90040401` → **404**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pe/driver-license
```

- Parâmetros de consulta: `documentType`, `documentNumber`
