# Criar uma validação biométrica

> Crie uma nova solicitação de validação biométrica via POST /v2/biometric-validations.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations`

Crie uma sessão de validação biométrica para verificar a identidade de um usuário por reconhecimento facial e prova de vida passiva em fluxos de validação, login, onboarding ou link de uso único.

- Pronto para SmartAccess e SmartEnroll
- Link por e-mail e webhook opcionais

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | ObjectId único do projeto em que esta validação biométrica será executada. Example: `project_123456789`. |
| `projectFlow` | `string` | Yes | — | ObjectId único da configuração do fluxo de projeto. Example: `flow_123456789`. |
| `identifier` | `string` | Yes | — | Identificador único do usuário ou da sessão (e-mail, telefone ou ID de usuário personalizado). Example: `user@example.com`. |
| `type` | `string` | Yes | — | Tipo de fluxo de validação (`validation`, `login`, `onboarding` ou `oneTimeLink`). Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | — | Data e hora de expiração opcional, em ISO-8601, da sessão de validação. Example: `2026-12-15T11:30:00Z`. |
| `redirectUrl` | `string` | No | — | URL de redirecionamento opcional após a conclusão. Example: `https://example.com/success`. |
| `webhookUrl` | `string` | No | — | URL de webhook opcional para notificações de conclusão. Example: `https://example.com/webhook`. |
| `requires2FA` | `boolean` | No | `false` | Indica se a autenticação de dois fatores é obrigatória. |
| `ipAddress` | `string` | No | — | Endereço IP opcional do usuário final. Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | `false` | Sinalizador opcional para enviar o link de validação por e-mail. |
| `email` | `string` | Conditional | — | E-mail do destinatário (obrigatório se `sendViaEmail` for `true`). Example: `user@example.com`. |
| `language` | `string` | No | `en` | Idioma dos modelos de e-mail (`en` ou `es`). Values: `en`, `es`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2026-12-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

Sessão de validação biométrica criada.

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "new",
    "identifier": "user@example.com",
    "type": "validation",
    "expiresAt": "2026-12-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:30:00Z"
  }
}
```

#### 409 MissingParameter

Parâmetro obrigatório ausente ou inválido.

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

## Valores de `type`

- `validation` — Validação biométrica geral de identidade.
- `login` — Verificação biométrica durante a autenticação do usuário.
- `onboarding` — Verificação biométrica durante o cadastro do usuário.
- `oneTimeLink` — Link hospedado de verificação biométrica de uso único.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `project`, `projectFlow`, `identifier`, `type` (`validation` | `login` | `onboarding` | `oneTimeLink`).
