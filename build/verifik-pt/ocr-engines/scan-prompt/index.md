# Scan Prompt

> API de OCR com extração de texto baseada em prompt para documentos legais
> Canonical docs: https://docs.verifik.co/verifik-pt/ocr-engines/scan-prompt/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt`

Extração de OCR com IA orientada por prompt para documentos de identidade e legais. Detecta automaticamente os tipos de documento, aplica modelos de prompt do sistema ou personalizados, permite a captura do verso e classifica divergências entre CC e DRCC da Colômbia.

- Modelos de prompt personalizados
- Classificação automática de documentos

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Imagem da frente do documento codificada em Base64 (data URI ou Base64 bruto) ou URL HTTPS. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | Imagem opcional do verso para documentos de dois lados. |
| `documentType` | `string` | No | — | Especifique o tipo de documento (por exemplo, `CC`, `DRCC`, `DNI`) para que a IA valide e extraia sem precisar adivinhar. |
| `template` | `string` | No | — | ObjectId opcional (24 caracteres hexadecimais) do modelo de Scan Prompt criado via `POST /v2/ocr/scan-prompt/template`. |
| `cropFace` | `boolean` | No | `false` | Envie `true` para recortar o rosto da foto do documento. |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "cropFace": true,
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 OK

Campos estruturados extraídos e metadados de validação.

```json
{
  "id": "xjicp",
  "data": {
    "__v": 0,
    "_id": "64d3ed6aed1c7d7ea391e617",
    "url": "https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1691610471704-image.jpeg",
    "type": "ocr",
    "client": "64404b1f9856cc8cebd762e7",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "deleted": false,
    "createdAt": "2023-08-09T19:47:54.214Z",
    "updatedAt": "2023-08-09T19:47:54.214Z",
    "requires2FA": false,
    "documentType": "CUSTOM",
    "OCRExtraction": {
      "fullName": "Juan Miguel Rodríguez López",
      "lastName": "Rodríguez López",
      "firstName": "Juan Miguel",
      "documentNumber": "01101101 01100001"
    },
    "documentNumber": "01101101 01100001",
    "imageValidated": false,
    "validationMethod": "SCAN_GPT"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 9, 2023 7:47 PM"
  }
}
```

#### 404 Not Found

Não foi possível extrair o documento.

```json
{
  "message": "Document not found",
  "code": "DOCUMENT_NOT_FOUND"
}
```

#### 409 MissingParameter

Parâmetro obrigatório image ausente.

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

## Recursos

1. **Identificação do tipo de documento com IA**: identifica automaticamente o tipo de documento legal.
2. **Extração precisa de dados**: usa tecnologia própria para extrair informações relevantes com alta precisão.
3. **Modelos de prompt flexíveis**: usa prompts de sistema predefinidos para uma extração eficiente e pronta para uso. Também permite criar modelos personalizados para refinar a lógica, ajustar os campos extraídos ou aprimorar o processo adicionando/removendo dados.

## Correspondência do documento

Quando `documentType` é `CC` (cédula colombiana) ou `DRCC` (carteira de motorista colombiana), `OCRExtraction` inclui `documentClassification`:

```json
"documentClassification": {
  "requestedDocumentType": "CC",
  "detectedDocumentType": "DRCC",
  "detectedDocumentName": "Licencia de Conducción",
  "isMatch": false,
  "confidence": 1,
  "reason": "El documento es una licencia de conducción del Ministerio de Transporte."
}
```

- `detectedDocumentType` is `CC`, `DRCC`, or `UNKNOWN`.
- `isMatch` só é verdadeiro quando a foto é do documento solicitado.
- Uma carteira de motorista enviada como `CC` ainda retorna HTTP 200, e `documentType` continua `CC`. `isMatch` é falso. Recuse essa foto no seu aplicativo.
- O mesmo vale, no sentido inverso, para uma cédula enviada como `DRCC`.
- Um passaporte, um documento de veículo (`TLCC`) ou uma classificação que não pôde ser executada resulta em `UNKNOWN`, com `isMatch` falso.

A mesma digitalização pode continuar em um SmartCheck a partir do [SmartScan no Smart-Agent](https://ai.verifik.co/smart-enroll/smart-scan). A foto é lida, e uma verificação configurada para esse tipo de documento, como a consulta de cédula colombiana, pode ser executada com o número extraído pelo OCR.

## Notas

- Use imagens codificadas em Base64 ou URLs diretas no parâmetro `image`.
- O parâmetro `cropFace` ajuda a melhorar a precisão ao focar no conteúdo do documento.
- Especifique `documentType` quando souber o tipo de documento para obter melhores resultados.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `image`. Opcionais: `backImage`, `documentType`, `template`, `cropFace`.
