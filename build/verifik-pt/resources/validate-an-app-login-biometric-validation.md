# Validar uma validação biométrica de login

> Processe os dados biométricos enviados pelos usuários para verificar sua identidade e concluir a validação
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/validate-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/validate`

Processe os dados biométricos enviados pelos usuários para verificar sua identidade e concluir a validação

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Imagem do rosto do usuário codificada em Base64 para validação biométrica. Example: `base64_encoded_image_data`. |

### Example Request Body

```json
{
  "image": "base64_encoded_image_data"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "status": "completed",
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "biometricData": {
      "faceImage": "base64_encoded_image",
      "template": "biometric_template_data",
      "quality": "good",
      "livenessScore": 0.95
    },
    "riskScore": 0.05,
    "completedAt": "2024-01-15T10:32:00Z",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 400

```json
{
  "error": "Invalid biometric data",
  "message": "INVALID_BIOMETRIC_DATA"
}
```

#### 400 (Liveness Failed)

```json
{
  "error": "Liveness detection failed",
  "message": "LIVENESS_DETECTION_FAILED"
}
```

#### 400 (Identity Failed)

```json
{
  "error": "Identity verification failed",
  "message": "IDENTITY_VERIFICATION_FAILED"
}
```

### Visão geral

Uma validação biométrica é uma instância no sistema da Verifik que permite processar e validar a identidade dos usuários por reconhecimento facial e prova de vida. Este endpoint processa os dados biométricos enviados pelos usuários para verificar sua identidade e concluir a validação. Normalmente é usado depois que o usuário conclui a sessão de prova de vida.

### Recursos

- **Verificação biométrica**: processa reconhecimento facial e prova de vida
- **Avaliação de qualidade**: analisa a qualidade da imagem e do template biométrico
- **Proteção antifraude**: segurança avançada contra tentativas biométricas falsas
- **Pontuação de risco**: calcula pontuações de risco para decisões de autenticação
- **Token de autenticação**: gera tokens seguros para acesso ao aplicativo
- **Várias linguagens de programação**: suporte a JavaScript, Python, PHP e Swift
- **Resultados abrangentes**: resultados detalhados de verificação e dados biométricos
- **Recursos de segurança**: validação da sessão de prova de vida e geração segura de tokens

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/validate
```

- Parâmetros do corpo: `image`
