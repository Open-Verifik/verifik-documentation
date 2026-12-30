# Criar modelo Scan Prompt

> Crie um modelo personalizado de extração OCR Scan Prompt com campos, tipos de documento e instruções de prompt via POST /v2/ocr/scan-prompt/template.
> Canonical docs: https://docs.verifik.co/verifik-pt/ocr-engines/scan-prompt/create-a-scan-prompt-template/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt/template`

Cria um modelo reutilizável de extração Scan Prompt com escopo de cliente definindo documentTypes suportados, campos estruturados, formato de saída e instruções do prompt.

- Modelo com escopo de cliente
- Reutilizável no Scan Prompt e Scan Agent

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome de exibição do modelo OCR. Example: `Custom CC Template`. |
| `code` | `string` | Yes | — | Código único legível por máquina para o modelo. Example: `custom_cc_v1`. |
| `prompt` | `string` | Yes | — | Texto de instrução do prompt (mínimo de 50 caracteres). Example: `From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.`. |
| `documentTypes` | `string[]` | Yes | — | Array não vazio (1 a 100) dos tipos de documento suportados (ex.: ["CC"]). |
| `fields` | `string[]` | Yes | — | Array não vazio (1 a 100) das chaves de campos estruturados a extrair. |
| `format` | `string` | Yes | — | Formato de saída desejado (por exemplo json). |
| `description` | `string` | No | — | Descrição opcional do modelo. Example: `Custom template for Colombian ID cards`. |
| `project` | `string` | No | — | ObjectId hexadecimal de 24 caracteres opcional do projeto. |
| `version` | `number` | No | `1` | Versão opcional do modelo (0.1 a 9999). |

### Example Request Body

```json
{
  "name": "Custom CC Template",
  "code": "custom_cc_v1",
  "description": "Modelo personalizado para documentos de identidade colombianos",
  "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber",
    "dateOfBirth"
  ],
  "format": "json",
  "version": 1
}
```

### Sample Responses

#### 200 OK

Modelo Scan Prompt recém-criado.

```json
{
  "data": {
    "_id": "67a1b2c3d4e5f6a7b8c9d0e1",
    "name": "Custom CC Template",
    "code": "custom_cc_v1",
    "description": "Custom template for Colombian ID cards",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber",
      "dateOfBirth"
    ],
    "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
    "format": "json",
    "system": false,
    "client": "68f18d25aafc7dbd2a0bd416",
    "active": true,
    "version": 1,
    "createdAt": "2026-12-09T12:00:00.000Z"
  }
}
```

#### 409 MissingParameter

Prompt com menos de 50 caracteres ou campo obrigatório ausente.

```json
{
  "code": "MissingParameter",
  "message": "\"prompt\" length must be at least 50 characters long"
}
```

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt/template
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Campos obrigatórios: `name`, `code`, `prompt` (mín. 50 car.), `documentTypes` (1–100 itens), `fields` (1–100 itens), `format`.
- Campos opcionais: `description`, `project`, `version`.
