# 🇺🇸 Kansas (EUA) — Carteira de motorista

> Valide uma carteira de motorista do Kansas (EUA) pelo número do documento, data de nascimento, nome e sobrenome — status, validade e credenciais.
> Canonical docs: https://docs.verifik.co/verifik-pt/driver-validation/kansas-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/kansas/driver-license`

Consulta por documentNumber, dateOfBirth (formato DD/MM/AAAA), firstName e lastName. A data de nascimento deve seguir o formato exigido pela API para evitar erro de validação.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número da carteira de motorista do Kansas. Example: `K12345678`. |
| `dateOfBirth` | `string` | Yes | — | Data de nascimento do titular (DD/MM/AAAA). Example: `29/01/1974`. |
| `firstName` | `string` | Yes | — | Nome do titular. Example: `MATEO`. |
| `lastName` | `string` | Yes | — | Sobrenome do titular. Example: `VERIFIK`. |

### Example Query

```json
{
  "documentNumber": "K12345678",
  "dateOfBirth": "29/01/1974",
  "firstName": "MATEO",
  "lastName": "VERIFIK"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cdlStatus": "",
    "currentCredentialInformation": [
      {
        "credentialType": "Driver's License",
        "issueDate": "03/04/2020",
        "expirationDate": "01/29/2026"
      }
    ],
    "dateOfBirth": "29/1/1974",
    "dlNumber": "K02884565",
    "dlStatus": "Valid",
    "documentNumber": "K12345678",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "systemGeneratedDl": "N"
  },
  "signature": {
    "dateTime": "January 19, 2024 4:36 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1Q8UH"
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
  "message": "missing documentNumber\n. missing dateOfBirth\n. missing firstName\n. missing lastName\n"
}
```

#### 409 (formato)

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

Este serviço permite **validar programaticamente** o status, restrições, endossos e designações de carteiras de motorista emitidas no estado do **Kansas** (EUA). Com um número válido da licença e os demais parâmetros obrigatórios, a resposta pode incluir status da licença, data de validade, tipo de credencial e demais detalhes retornados pela fonte.

É útil para conferir credenciais de motoristas e apoiar fluxos de **conformidade** e **onboarding**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Parâmetros de consulta: `documentNumber`, `dateOfBirth`, `firstName`, `lastName`
