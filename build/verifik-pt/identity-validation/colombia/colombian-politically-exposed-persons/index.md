# 🇨🇴 Colômbia — Consulta PEP (AML)

> Verifique PPE (pessoa politicamente exposta) para CC ou NIT.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity-validation/colombia/colombian-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/co/politically-exposed-persons`

Triagem AML de PPE (pessoas politicamente expostas). Não é o visto PEP de imigração — veja Colômbia — PEP (estadia).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC (pessoa) ou NIT (empresa). |
| `documentNumber` | `string` | Yes | — | Número sem espaços ou pontuação. Example: `123456789`. |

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
    "documentType": "CC",
    "documentNumber": "123456789",
    "detail": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 22, 2023 8:02 PM"
  },
  "id": "PEP001"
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
  "message": "documentType must be one of: [CC, NIT]"
}
```

### Notas

- **PEP (AML)** ≠ **PEP** de imigração (veja o link acima).
- **`documentType`** apenas **`CC`** ou **`NIT`**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/politically-exposed-persons
```

- Parâmetros de consulta: `documentType`, `documentNumber`
