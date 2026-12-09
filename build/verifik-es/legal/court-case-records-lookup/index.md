# Consulta de Expedientes Judiciales

> Retrieve details of legal processes by case number in Colombia
> Canonical docs: https://docs.verifik.co/verifik-es/legal/court-case-records-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/co/legal-process/{caseNumber}`

Retrieve details of legal processes by case number in Colombia

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `caseNumber` | `string` | Yes | — | Case number to look up. Example: `123456789`. |

### Example Path Parameters

```json
{
  "caseNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "caseNumber": "123456789",
    "status": "active",
    "details": {}
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

This service allows you to retrieve details of legal processes by case number in Colombia.

## Related Resources

- [Recuperar Detalles de Proceso Legal por Número](/verifik-es/legal/recuperar-detalles-proceso-legal-por-numero)
- [Procesos Legales Colombianos](/verifik-es/legal/procesos-judiciales-colombianos)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/legal-process/{caseNumber}
```

- Path params: `caseNumber`
