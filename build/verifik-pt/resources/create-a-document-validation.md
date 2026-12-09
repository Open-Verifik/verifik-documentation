# Criar uma Document Validation

> Crie um novo registro independente de Document Validation via POST /v2/document-validations.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations`

Cria um novo registro de Document Validation diretamente sob sua conta de cliente com documentType, documentNumber, URL da imagem do documento e metadados opcionais de webhook/redirect.

- Criação direta servidor a servidor
- Suporte a Webhook e Redirect

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Código do tipo de documento (por exemplo CC, DNI, INE, PA). |
| `documentNumber` | `string` | No | — | Número do documento associado à validação. Example: `1234567890`. |
| `type` | `string` | No | `validation` | Tipo do fluxo de validação. Values: `validation`, `login`, `signup`, `ocr`, `demo`. Example: `validation`. |
| `url` | `string` | No | — | URL HTTPS opcional da imagem do documento. Example: `https://storage.verifik.co/docs/front.jpg`. |
| `redirectUrl` | `string` | No | — | URL de redirecionamento opcional após a validação. Example: `https://example.com/kyc/complete`. |
| `webhookUrl` | `string` | No | — | URL de callback de webhook opcional. Example: `https://example.com/webhooks/verifik`. |
| `requires2FA` | `boolean` | No | `false` | Define se a autenticação em dois fatores é obrigatória. |

### Example Request Body

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "type": "validation",
  "redirectUrl": "https://example.com/kyc/complete",
  "webhookUrl": "https://example.com/webhooks/verifik",
  "requires2FA": false
}
```

### Sample Responses

#### 200 OK

Registro de Document Validation recém-criado.

```json
{
  "data": {
    "_id": "67a2b3c4d5e6f7a8b9c0d1e2",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentType": "CC",
    "documentNumber": "1234567890",
    "type": "validation",
    "status": "ASSESSING",
    "requires2FA": false,
    "redirectUrl": "https://example.com/kyc/complete",
    "webhookUrl": "https://example.com/webhooks/verifik",
    "createdAt": "2026-12-09T14:00:00.000Z",
    "updatedAt": "2026-12-09T14:00:00.000Z"
  }
}
```

#### 401 Unauthorized

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

```json
{
  "code": "MissingParameter",
  "message": "Missing required fields"
}
```

## Endpoints relacionados

- Para executar validação oficial de nome em um registro existente, use [Validar nome e registro oficial](/verifik-pt/resources/create-a-name-validation).
- Consulte [Visão geral de Document Validations](/verifik-pt/resources/document-validations) para todo o ciclo CRUD.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/document-validations
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros do corpo: `documentType`, `documentNumber`, `type` (`validation` | `login` | `signup` | `ocr` | `demo`), `url`, `redirectUrl`, `webhookUrl`, `requires2FA`.
