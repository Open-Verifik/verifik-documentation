# Chile — Consulta de contribuinte (RUT)

> Consulta registros de contribuinte chileno por RUT — campos de nome estruturados a partir de fontes orientadas a tributação para KYB, faturamento e verificação de fornecedores.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/chile-taxpayer/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/taxpayer`

Retorna campos de nome e identificadores alinhados ao uso do registro tributário — ideal para KYB, onboarding de fornecedores e validação de faturas/notas fiscais quando o RUT deve corresponder aos dados do contribuinte registrado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Deve ser RUT. |
| `documentNumber` | `string` | Yes | — | Identificador tributário (apenas dígitos; formatação normalizada pelo serviço). Example: `263007905`. |

### Example Query

```json
{
  "documentType": "RUT",
  "documentNumber": "263007905"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "RICHARD",
      "DANIEL",
      "BARBERA",
      "MARICHAL"
    ],
    "documentNumber": "263007905",
    "documentType": "RUT",
    "firstName": "RICHARD DANIEL",
    "fullName": "RICHARD DANIEL BARBERA MARICHAL",
    "lastName": "BARBERA MARICHAL"
  },
  "signature": {
    "dateTime": "April 9, 2026 3:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "S40CG"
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
  "message": "documentNumber maximum length exceeded.\n"
}
```

Use este endpoint quando precisar de dados de identidade **orientados ao contribuinte** para um **RUT** chileno (não o fluxo civil da cédula). Ele complementa a **[Verificação de identidade no Chile](/identity/chile)** (`v2/cl/cedula`), que é voltada à consulta **RUN/registro civil**.

## Referência da API

### Observações

- Prefira **`v2/cl/cedula`** para correspondência de identidade civil (RUN); use **`v2/cl/taxpayer`** quando o registro do **contribuinte RUT** for a fonte de verdade.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/taxpayer
```

- Parâmetros de consulta: `documentType`, `documentNumber`
