# 🇨🇴 Colômbia — Situação militar

> Consulte a situação militar na Colômbia com cédula de cidadania (CC).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-situacion-militar/

### Endpoint

**GET** `https://api.verifik.co/v2/co/situacion-militar`

Envie documentType=CC e documentNumber como query. Apenas CC (Cédula de Ciudadanía) é aceito.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Deve ser CC. CE, PPT etc. são rejeitados neste endpoint. |
| `documentNumber` | `string` | Yes | — | Número da cédula a consultar. Example: `1121329661`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "adress": "Endereço ou texto orientativo conforme a fonte",
    "documentNumber": "1121329661",
    "documentType": "CC",
    "fullName": "SOBRENOME NOME",
    "place": "Texto de local do registro",
    "remissSince": "Data ou texto de status quando aplicável",
    "state": "Texto da situação militar"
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
  "message": "Erro de validação (parâmetro ausente ou documentType diferente de CC)."
}
```

### Notas

- Somente **`CC`** é válido para **`documentType`**.
- O conteúdo dos campos depende do registro na fonte oficial.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/situacion-militar
```

- Parâmetros de consulta: `documentType`, `documentNumber`
