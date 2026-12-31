# Criar uma validação de documento para um cadastro de aplicativo

> Crie uma validação de documento para um cadastro de aplicativo e verifique documentos de identidade
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

Uma validação de documento é uma instância no sistema da Verifik que permite processar e validar documentos de identidade durante o registro de aplicativo. Esse processo garante a autenticidade dos documentos dos usuários e oferece verificação segura por meio de vários métodos de análise.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | No | — | A imagem do documento codificada em base64 que será digitalizada e analisada. É obrigatório enviar image ou backImage Example: `base64_encoded_document_image`. |
| `backImage` | `string` | No | — | A imagem do verso do documento codificada em base64 que será digitalizada e analisada. É obrigatório enviar image ou backImage Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `s` | Use force para substituir valores de tentativas anteriores. Quando definido como true, permite criar uma nova validação de documento mesmo que já exista uma para o registro de aplicativo. O padrão é false |

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentValidation": {
      "_id": "507f1f77bcf86cd799439011",
      "appRegistration": "507f1f77bcf86cd799439012",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439014",
      "projectFlow": "507f1f77bcf86cd799439015",
      "documentType": "Passport",
      "documentCategory": "ID",
      "status": "ASSESSING",
      "validationMethod": "OCR",
      "inputMethod": "FILE_UPLOAD",
      "imageValidated": false,
      "namesMatch": false,
      "fullNameMatchPercentage": 0,
      "firstNameMatchPercentage": 0,
      "lastNameMatchPercentage": 0,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 422

```json
{
  "code": "MissingParameter",
  "message": "missing image"
}
```

#### 422 (Missing Image or BackImage)

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 409 (Already Exists)

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 409 (Document Liveness Failed)

```json
{
  "code": "document_liveness_failed",
  "message": "409:document_liveness_failed",
  "data": {
    "documentLiveness": {
      "_id": "69001b0d3440483cbaae2d68",
      "isLive": false,
      "aggregatedScore": 0.142,
      "screenReplayScore": 0.142
    }
  }
}
```

> **WARNING**
O token JWT que você deve usar ao criar `App Registration Document Validations` é fornecido pelo `App Registration` na criação. Você deve usar o token retornado ao criar um [registro de aplicativo](/verifik-pt/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

### Notas

- **Registro de aplicativo obrigatório**: este endpoint exige uma sessão ativa de registro de aplicativo. Use o token retornado ao criar o registro de aplicativo.
- **Pelo menos uma imagem é obrigatória**: a requisição deve conter `image` ou `backImage` (ou ambos).
- **Processamento de documentos**: os documentos são processados com OCR (reconhecimento óptico de caracteres) para extrair e validar informações.
- **Valores de status**: o status da validação de documento pode ser `ASSESSING`, `VALIDATED`, `FAILED` ou outros valores, dependendo do processo de validação.
- **Cobrança de créditos**: este endpoint debita automaticamente créditos do seu plano SmartEnroll.
- **Vivacidade de documentos na etapa 2 do SmartEnroll**: quando `projectFlow.documents.documentLiveness.enabled` é `true`, a Verifik executa automaticamente a Vivacidade de documentos na imagem do documento enviado, antes do OCR e da consulta aos registros.
  - Ao detectar falsificação (`isLive: false`), a Verifik envia o webhook **`onboarding_document_liveness_failed`** (com o resumo forense) **antes** de retornar HTTP `409 document_liveness_failed`.
  - Em caso de aprovação (`isLive: true`), o resumo **`documentLiveness`** preenchido é anexado ao registro `DocumentValidation` e incluído no webhook `onboarding_document_validation_created`.
- **Indicador force**: use o parâmetro `force` para substituir validações de documento existentes, se necessário.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- Parâmetros do corpo: `image`, `backImage`, `force`
