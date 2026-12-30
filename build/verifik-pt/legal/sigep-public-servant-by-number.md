# 🇨🇴 Colômbia — SIGEP por documento

> Consulte o diretório SIGEP com CC ou NIT (servidores e contratados).
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/sigep-public-servant-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/number`

Use documentType e documentNumber. Para busca só por nome completo, use SIGEP por nome.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC ou NIT (validação da API). |
| `documentNumber` | `string` | Yes | — | Sem espaços ou pontuação. Example: `34503110`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "34503110"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "documentType": "CC",
    "documentNumber": "34503110",
    "records": [],
    "legend": ""
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:49 AM"
  },
  "id": "VMH0I"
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
  "message": "documentType must be one of: [CC,NIT]"
}
```

### Notas

- **`documentType`** deve ser **`CC`** ou **`NIT`**.
- **200** com **`records`** vazio é possível.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/number
```

- Parâmetros de consulta: `documentType`, `documentNumber`
