# 🇨🇴 Certificado de validade (profissionais jurídicos)

> Consulte a vigência do certificado de profissionais jurídicos na Colômbia (CC/CE, quality).
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/certificate-of-validity-for-legal-professionals/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/certificado/vigencia`

Verifica o certificado e a vigência de profissionais jurídicos na Colômbia. Envie documentType (CC ou CE), documentNumber e quality (ex.: ABG, JUEZPAZ, LT) na query. O campo encalidad segue a grafia da API.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Apenas CC ou CE. |
| `documentNumber` | `string` | Yes | — | Número do documento a consultar. Example: `123456789`. |
| `quality` | `string` | Yes | — | Código da categoria (ex.: ABG, JUEZPAZ, LT). |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "quality": "ABG"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "certificado": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "encalidad": "Abogado",
    "estado": "Vigente",
    "fechaCreacion": "30/05/2014",
    "fechaExpedicion": "2014/05/30",
    "idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
    "motivoNoVigencia": " - ",
    "numeroTarCarLice": "123456",
    "observacionesPenaAccesoria": null
  },
  "signature": {
    "dateTime": "April 5, 2024 2:17 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CHKEH"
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
  "message": "Erro de validação (parâmetro ausente ou inválido, ou documentType diferente de CC/CE)."
}
```

### Notas

- Somente **`CC`** e **`CE`** são aceitos para **`documentType`** (não NIT).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `quality`
