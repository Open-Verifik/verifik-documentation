# 🇨🇴 Colômbia — RG com dados estendidos

> CC com data de emissão em DD/MM/AAAA (dados estendidos).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-full-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

documentType=CC, documentNumber, data de emissão date (DD/MM/AAAA). O mesmo em POST.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Apenas CC. |
| `documentNumber` | `string` | Yes | — | Número sem espaços. Example: `123456789`. |
| `date` | `string` | Yes | — | Data de emissão DD/MM/AAAA. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "gender": "HOMBRE",
    "isAlive": true
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 11:42 AM"
  }
}
```

#### 404 (Não encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Indisponível / Parâmetro incorreto)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

#### 409 (Indisponível / Parâmetro incorreto) (2)

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

### Notas

- **`date`** é a data de **emissão**, não de nascimento.
- **Semântica 404 vs 409**: O status 404 é estritamente reservado para registros inexistentes confirmados. Falhas na fonte oficial retornam **409 `Endpoint_out_of_service`** sem cobrança.
- Pode incluir dados pessoais sensíveis.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `date`
