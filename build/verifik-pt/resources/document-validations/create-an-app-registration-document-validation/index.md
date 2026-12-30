# Criar uma validação de documento para um cadastro de aplicativo

> Crie uma validação de documento para um cadastro de aplicativo e verifique documentos de identidade
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/document-validations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

Envie imagens da frente e/ou do verso do documento para uma sessão ativa de cadastro do SmartEnroll. Executa a extração OCR, aplica a verificação cruzada do código de barras PDF417 colombiano quando ativada no projeto e vincula a validação à pessoa cadastrada.

- Requer JWT do cadastro de aplicativo
- Código de barras colombiano automático (fluxo do projeto)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <app_registration_token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Imagem da frente do documento em Base64. É obrigatório enviar `image` ou `backImage`. Example: `base64_encoded_document_image`. |
| `backImage` | `string` | Conditional | — | Imagem do verso do documento em Base64. É obrigatório enviar `image` ou `backImage`. Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `false` | Substitui uma tentativa anterior de validação de documento no mesmo cadastro de aplicativo. Example: `true`. |
| `barcodeReadAttempts` | `integer` | No | — | Número opcional de novas tentativas de leitura do código de barras (`1`–`20`) quando a validação do código de barras colombiano está ativa no projeto. |

É preciso enviar pelo menos um: `image` ou `backImage`.

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200 OK

Validação de documento criada e vinculada ao cadastro de aplicativo.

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
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 409 Already Exists

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 422 Missing Image

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 404 Not Found

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING: Token do cadastro de aplicativo obrigatório**
Autentique este endpoint com o `token` JWT retornado ao criar um [cadastro de aplicativo](/verifik-pt/resources/app-registrations/create-an-app-registration).

## Código de barras da cédula colombiana {#colombian-cedula-barcode}

Quando o **projeto** do SmartEnroll (ou o fluxo do projeto) tem **`colombianBarcodeValidation`** ativo, enviar **`backImage`** em uma captura de **CC** colombiana inicia a leitura do código de barras PDF417 e a verificação cruzada com os dados do OCR e do cadastro. Os resultados aparecem na validação de documento (por exemplo, dentro da extração OCR como **`barcodeValidation`**) com os mesmos vereditos de [Colômbia: código de barras da cédula](/verifik-pt/identity-validation/colombia/colombian-cedula-barcode): `confirmed`, `mismatch` ou `unreadable`.

Não é preciso enviar um indicador separado neste endpoint: a configuração do projeto define se a etapa do código de barras é executada. Para acesso direto à API fora do cadastro hospedado, use `POST /v2/co/cedula/barcode` ou ative **`colombianBarcodeValidation`** no [Scan Agent](/verifik-pt/ocr-engines/scan-agent).

## Notas

- **Pelo menos uma imagem obrigatória**: envie `image`, `backImage` ou ambas.
- **Cobrança de créditos**: os créditos são cobrados automaticamente do seu plano SmartEnroll.
- **Indicador force**: defina `force: true` para substituir uma tentativa existente de validação de documento no mesmo cadastro de aplicativo.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <app_registration_token>`
- Parâmetros do corpo: `image` (condicional), `backImage` (condicional), `force` (booleano), `barcodeReadAttempts` (1–20).
