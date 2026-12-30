# 🇨🇴 Colômbia — Consulta de advogados

> Consulte o cadastro público de advogados na Colômbia com CC, CE ou NIT.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/lawyer-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/abogados`

Envie documentType (CC, CE ou NIT) e documentNumber na query. Os registros vêm no array results.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE ou NIT. |
| `documentNumber` | `string` | Yes | — | Número a consultar. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "María",
    "fullName": "María González López",
    "lastName": "González López",
    "results": [
      {
        "documentNumber": "123456789",
        "documentTypeName": "Cédula de ciudadanía",
        "firstName": "María",
        "lastName": "González López",
        "statusName": "Vigente",
        "tarcarliceNumber": "987654"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "ABC12"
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
  "message": "Erro de validação (documentType deve ser CC, NIT ou CE)."
}
```

### Notas

- Apenas **`CC`**, **`CE`** e **`NIT`** são aceitos para **`documentType`**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/abogados
```

- Parâmetros de consulta: `documentType`, `documentNumber`
