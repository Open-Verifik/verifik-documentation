# Criar uma validação biométrica de registro de aplicativo

> Crie uma validação biométrica para um registro de aplicativo usando reconhecimento facial e prova de vida
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/create-an-app-registration-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-registration`

Uma validação biométrica é uma instância no sistema da Verifik que permite processar e validar a identidade dos usuários por reconhecimento facial e prova de vida durante o onboarding. Esse processo garante a autenticidade dos usuários ao verificar suas características biométricas únicas com tecnologia de segurança avançada…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Imagem facial codificada em Base64 que será usada para validação biométrica e prova de vida. A imagem deve estar no formato data URI (por exemplo, data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...) |
| `os` | `string` | Yes | — | Sistema operacional do dispositivo. Valores válidos: DESKTOP, IOS, ANDROID |
| `force` | `boolean` | No | `s` | Indicador opcional para forçar a criação mesmo que a pessoa já exista. O padrão é false. Quando definido como true, substitui os registros de pessoa existentes, se necessário |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "os": "DESKTOP"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "STARTED",
    "email": "user@example.com",
    "countryCode": "+1",
    "phone": "5551234567",
    "biometricValidation": "674de8df21c72be3cc42b8a8",
    "person": "674de8df21c72be3cc42b8a9",
    "informationValidation": "674de8df21c72be3cc42b8a10",
    "assignedCollection": "507f1f77bcf86cd799439016",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 409 (Person Already Set)

```json
{
  "code": "person_already_set",
  "message": "409:person_already_set"
}
```

#### 409 (Liveness Failed)

```json
{
  "code": "Conflict",
  "message": "liveness_failed@0.45",
  "failureKind": "score",
  "failureReason": "liveness_failed",
  "livenessScore": 0.45,
  "minimumScore": 0.65,
  "scoreBand": "far_miss",
  "attemptsUsed": 1,
  "attemptLimit": 3,
  "remainingAttempts": 2
}
```

#### 409 (Capture Quality Reject)

```json
{
  "code": "Conflict",
  "message": "liveness_quality@ERR_PAYLOAD_IS_TOO_LARGE",
  "failureKind": "quality",
  "failureReason": "image_too_large",
  "minimumScore": 0.65,
  "attemptsUsed": 0,
  "attemptLimit": 3,
  "remainingAttempts": 3
}
```

#### 404

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING**
O token JWT que você deve usar ao criar `App Registration Biometric Validations` é fornecido pelo `App Registration` na criação. Você deve usar o token retornado ao criar um [registro de aplicativo](/verifik-pt/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

### Notas

- **Registro de aplicativo obrigatório**: este endpoint exige uma sessão ativa de registro de aplicativo com status "STARTED" ou "ONGOING".
- **Prova de vida**: tecnologia antifalsificação avançada garante que a pessoa verificada esteja fisicamente presente.
- **Integração com coleção**: o projeto deve ter uma coleção atribuída para armazenar os dados biométricos.
- **Criação da pessoa**: um registro de pessoa é criado automaticamente e vinculado ao registro de aplicativo.
- **Cobrança de créditos**: este endpoint debita automaticamente créditos do seu plano SmartEnroll.
- **Processamento de imagem**: as imagens faciais são processadas tanto para correspondência biométrica quanto para prova de vida.
- **Indicador force**: use o indicador force para substituir registros de pessoa existentes, se necessário.
- **Configuração da prova de vida**: o sistema usa as configurações padrão de prova de vida do fluxo de projeto (pontuação mínima: 0.6, modo de busca: ACCURATE, pontuação mínima de busca: 0.9). Elas podem ser personalizadas na configuração do seu fluxo de projeto.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/app-registration
```

- Parâmetros do corpo: `image`, `os`, `force`
