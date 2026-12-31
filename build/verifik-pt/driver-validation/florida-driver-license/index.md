# 🇺🇸 Flórida (EUA) — Carteira de motorista

> Valide carteiras de motorista da Flórida (EUA) pelo número do documento — status, validade, restrições e endossos.
> Canonical docs: https://docs.verifik.co/verifik-pt/driver-validation/florida-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/florida/driver-license`

Consulta por documentNumber (número da carteira de motorista da Flórida), enviado como parâmetro de consulta na requisição GET.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número da carteira de motorista da Flórida. Example: `B123-456-78-910-0`. |

### Example Query

```json
{
  "documentNumber": "B123-456-78-910-0"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "designations": "None on Record",
    "documentNumber": "B123-456-78-910-0",
    "endorsements": "None on Record",
    "restrictions": "None on Record",
    "status": "As of February 26, 2024, at 12:11 AM, Florida driver license number B123-456-78-910-0 is Valid. This license is a Class E with an expiration date of 12/28/2026."
  },
  "signature": {
    "dateTime": "March 12, 2024 8:15 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XUXSL"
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

#### 409 (tipo)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

Este serviço permite **validar o status, restrições, endossos e designações** de carteiras de motorista emitidas no estado da **Flórida** (EUA). Informando um **número válido** da licença, a resposta pode incluir status, data de validade, restrições, endossos e designações retornados pela fonte.

É adequado para conferência de credenciais de motoristas e fluxos de **conformidade** e **segurança**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Parâmetros de consulta: `documentNumber`
