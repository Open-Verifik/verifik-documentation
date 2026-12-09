# Atualizar uma Biometric Validation

> Atualize status, metadados, coleção atribuída ou configuração de redirect/webhook em uma Biometric Validation existente via PUT /v2/biometric-validations/{id}.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/update-a-biometric-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/biometric-validations/{id}`

Atualiza campos mutáveis em um registro existente de Biometric Validation — incluindo status, type, redirectUrl, webhookUrl, assignedCollection, livenessScore ou metadados de falha. Pelo menos um campo deve ser fornecido no corpo JSON.

- Atualização com escopo de cliente
- Requer >= 1 campo no corpo

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId hexadecimal de 24 caracteres da Biometric Validation a atualizar. Example: `674de8df21c72be3cc42b8a7`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Novo status do ciclo de vida da validação. Values: `failed`, `validated`, `sent`, `new`, `expired`. Example: `validated`. |
| `type` | `string` | No | — | Categoria do fluxo de validação. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `redirectUrl` | `string` | No | — | URL de redirecionamento atualizada. Example: `https://example.com/onboarding/done`. |
| `webhookUrl` | `string` | No | — | URL de callback de webhook atualizada. Example: `https://example.com/webhooks/biometric`. |
| `url` | `string` | No | — | Referência URL da imagem facial armazenada. |
| `requires2FA` | `boolean` | No | — | Ativa ou desativa a exigência de autenticação em dois fatores. |
| `assignedCollection` | `string` | No | — | ObjectId da coleção atribuída a este registro biométrico. |
| `collectionCode` | `string` | No | — | Código textual da coleção. |
| `livenessScore` | `number` | No | — | Pontuação numérica de prova de vida. |
| `failedReason` | `string` | No | — | Explicação legível da falha quando status for failed. |
| `location` | `string` | No | — | Texto opcional de localização geográfica. |
| `response` | `object` | No | — | Objeto opcional contendo a resposta bruta do provedor. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Example Request Body

```json
{
  "status": "validated",
  "redirectUrl": "https://example.com/onboarding/done",
  "webhookUrl": "https://example.com/webhooks/biometric"
}
```

### Sample Responses

#### 200 OK

Registro de Biometric Validation atualizado.

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "68f18d25aafc7dbd2a0bd416",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "validated",
    "type": "onboarding",
    "redirectUrl": "https://example.com/onboarding/done",
    "webhookUrl": "https://example.com/webhooks/biometric",
    "updatedAt": "2026-12-09T14:20:00.000Z"
  }
}
```

#### 409 MissingParameter

Corpo vazio ou valor enum inválido.

```json
{
  "code": "MissingParameter",
  "message": "No parameters provided to update"
}
```

#### 404 Not Found

Biometric Validation não encontrada para este cliente.

```json
{
  "code": "NotFound",
  "message": "biometric_validation_not_found"
}
```

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/biometric-validations/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de caminho: `id` (obrigatório).
- Parâmetros do corpo (pelo menos um): `status` (`failed` | `validated` | `sent` | `new` | `expired`), `type`, `redirectUrl`, `webhookUrl`, `url`, `requires2FA`, `assignedCollection`, `collectionCode`, `livenessScore`, `failedReason`, `location`, `response`.
