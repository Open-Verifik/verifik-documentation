# Obter registro de aplicativo

> Obtenha um registro de aplicativo específico pelo ID
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/retrieve-an-app-registration/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations/{id}`

Obtenha informações detalhadas de um registro de aplicativo específico pelo ID. Você pode popular objetos relacionados, como validações, projeto e fluxo de projeto.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | O identificador único do registro de aplicativo |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | Inclui objetos relacionados. Disponíveis: project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person, face, documentFace, compareFaceVerification, cryptoValidation, formSubmittion, signature, accessControlLog |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "project",
    "projectFlow",
    "emailValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "507f1f77bcf86cd799439015",
      "type": "onboarding",
      "target": "personal"
    },
    "status": "ONGOING",
    "email": "user@example.com",
    "phone": "1234567890",
    "countryCode": "+1",
    "currentStep": "1",
    "language": "en",
    "emailValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "email": "user@example.com",
      "status": "validated"
    },
    "phoneValidation": {
      "_id": "674de8df21c72be3cc42b8a9",
      "phone": "1234567890",
      "status": "validated"
    },
    "biometricValidation": null,
    "documentValidation": null,
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a10",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "AppRegistration_not_found",
  "code": "NotFound"
}
```

### Como ler as pontuações de comparação facial (SmartEnroll)

**Não** existe um `GET /v2/face-verifications/:id` público (ou similar) para carregar uma FaceVerification apenas pelo id. Após uma comparação facial hospedada, a pontuação fica no documento `FaceVerification` vinculado, referenciado por `compareFaceVerification` no registro de aplicativo.

```
GET https://api.verifik.co/v2/app-registrations/{id}?populates[]=compareFaceVerification
```

O objeto populado inclui campos como `result.score`, `result.passed`, `result.compare_min_score` e `comparedAt`. Os registros FaceVerification têm TTL de cerca de **90 dias** em produção (menor em desenvolvimento); após a expiração, o objeto pode vir vazio mesmo que o registro de aplicativo permaneça.

### Notas

- **Populates**: use o parâmetro de consulta `populates[]` para incluir objetos relacionados na resposta. Isso reduz a necessidade de chamadas adicionais à API.
- **Sem URL de continuação**: esta resposta não inclui um `link` hospedado de retomada. Use [Reenviar um link de registro de aplicativo](/verifik-pt/resources/app-registrations/resend-an-app-registration-link) quando o usuário precisar continuar o SmartEnroll.
- **Acesso por token**: ao usar um token de registro de aplicativo, você pode acessar seu próprio registro pelo endpoint `/me` ou omitindo o ID.
- **Valores de status**: o status pode ser `STARTED`, `ONGOING`, `COMPLETED`, `COMPLETED_WITHOUT_KYC`, `FAILED`, `NEEDS_MANUAL_VERIFICATION` ou `EXPIRED`.
- **Objetos relacionados**: os objetos populados trazem todos os detalhes, e não apenas referências de identificador.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/app-registrations/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros de consulta: `populates[]`
