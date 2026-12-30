# 🇺🇸 Estados Unidos — Verificação de SSN (*Social Security Number*)

> Valide números de Seguro Social (SSN) emitidos nos EUA. GET /v2/usa/ssn com o parâmetro documentNumber.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/united-states/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/ssn`

Valide um SSN dos EUA passando o número no parâmetro de consulta documentNumber, exatamente como aparece no documento (incluindo hífens, se aplicável).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | SSN a consultar, no mesmo formato do documento. Example: `123-45-678`. |

### Example Query

```json
{
  "documentNumber": "123-45-678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "firstYearIssued": "1936",
    "issuingState": "Oklahoma (OK)",
    "SSN": "123-45-678",
    "valid": true
  },
  "signature": {
    "dateTime": "April 11, 2023 3:42 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "missing documentNumber\n"
}
```

A API de verificação de SSN da Verifik permite **autenticar números de Seguro Social** emitidos nos Estados Unidos com base em dados oficiais. É adequada para fluxos de **KYC**, **prevenção a fraudes** e exigências regulatórias em que a validade do SSN precisa ser confirmada.

## O que esta API valida?

A API consulta registros oficiais para retornar informações como:

-   **SSN**: dados associados à autenticidade do número.
-   **Estado emissor**: indicação do estado de emissão, quando disponível.
-   **Ano da primeira emissão**: primeiro ano em que o SSN foi emitido.
-   **Status de validade**: se o número é considerado válido/ativo segundo a fonte.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/usa/ssn
```

- Parâmetros de consulta: `documentNumber`
