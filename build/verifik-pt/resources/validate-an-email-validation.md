# Confirmar uma validação de e-mail

> Confirme uma validação de e-mail informando o código de verificação
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/validate-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/{id}/validate`

Este serviço confirma uma validação de e-mail por meio do código de verificação informado. O sistema compara o código com o que está armazenado e atualiza o status da validação de acordo com o resultado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Parâmetro de caminho com o id único. |

### Example Path Parameters

```json
{
  "id": "email_validation_123456789"
}
```

### Example Request Body

```json
{
  "verificationCode": "123456"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "validated",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "attempts": 1,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z",
    "validatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid verification code",
  "code": "INVALID_CODE"
}
```

#### 409

```json
{
  "success": false,
  "error": "Verification code expired",
  "code": "CODE_EXPIRED"
}
```

#### 410

```json
{
  "success": false,
  "error": "Maximum attempts exceeded",
  "code": "MAX_ATTEMPTS_EXCEEDED"
}
```

#### `Content-Type`

**Tipo:** String
**Obrigatório:** Obrigatório
**Valor:** `application/json`

#### `Authorization`

**Tipo:** String
**Obrigatório:** Obrigatório
**Valor:** `Bearer {YOUR_ACCESS_TOKEN}`

### Características

- **Validação de código**: valida códigos OTP de 6 dígitos enviados por e-mail
- **Controle de tentativas**: acompanha as tentativas de validação e os limites máximos
- **Expiração**: trata códigos expirados com respostas apropriadas
- **Atualização de status**: atualiza o status da validação após uma verificação bem-sucedida
- **Registro de data e hora**: registra quando a validação foi concluída
- **Várias linguagens**: suporte a JavaScript, Python, PHP e Swift
- **Tratamento de erros**: respostas de erro detalhadas para diferentes cenários

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/email-validations/{id}/validate
```

- Parâmetros de caminho: `id`
