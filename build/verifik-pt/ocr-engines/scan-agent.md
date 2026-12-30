# Scan Agent

> Endpoint do agente de OCR do SmartScan (POST /v2/ocr/scan-agent) para extração estruturada de documentos de vários lados, com validação opcional do código de barras PDF417 da cédula colombiana.
> Canonical docs: https://docs.verifik.co/verifik-pt/ocr-engines/scan-agent/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-agent`

Agente de extração de documentos com IA do SmartScan para documentos de identidade de um ou dois lados. Extrai campos estruturados usando regras do fluxo de projeto ou modelos personalizados, define validationMethod como SCAN_AGENT e, opcionalmente, executa a verificação cruzada do código de barras PDF417 da cédula colombiana.

- Captura de frente e verso
- Código de barras PDF417 colombiano opcional
- Sujeito à política de retenção de dados

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Imagem da frente do documento em Base64 bruto, data URI `data:image/...;base64,...` ou URL HTTPS. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | Imagem opcional do verso do documento (obrigatória para decodificar o código de barras PDF417 da cédula colombiana). Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `documentType` | `string` | No | — | Indicação opcional do tipo de documento (por exemplo, `CC`, `DNI`, `INE`, `PA`). |
| `template` | `string` | No | — | ObjectId opcional de 24 caracteres hexadecimais de um Scan Template para fixar o esquema e os campos de extração. |
| `project` | `string` | No | — | ObjectId opcional de 24 caracteres hexadecimais do Project associado a esta extração. |
| `projectFlow` | `string` | No | — | ObjectId opcional de 24 caracteres hexadecimais do ProjectFlow que fornece as regras de extração e de código de barras do fluxo. |
| `documentValidationId` | `string` | No | — | ObjectId opcional de 24 caracteres hexadecimais do `DocumentValidation` ao qual a extração será vinculada. |
| `colombianBarcodeValidation` | `boolean` | No | `false` | When `true`, runs Colombian cédula PDF417 barcode anti-fraud validation on `backImage` and attaches results under `OCRExtraction.barcodeValidation`. If omitted, the `projectFlow` setting applies. |
| `barcodeReadAttempts` | `integer` | No | — | Limite opcional de tentativas de decodificação do código de barras (`1`–`20`) quando `colombianBarcodeValidation` está ativado. |

O alias legado `POST /v2/ocr/scan-gpt` usa a mesma família de extração `SCAN_AGENT` (`image` obrigatório; `documentType`, `backImage`, `template` opcionais). Novas integrações devem usar `POST /v2/ocr/scan-agent`.

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "backImage": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "documentType": "CC",
  "colombianBarcodeValidation": true
}
```

### Sample Responses

#### 200 OK (with Barcode)

Extração estruturada com verificação cruzada do código de barras PDF417 colombiano confirmada.

```json
{
  "data": {
    "validationMethod": "SCAN_AGENT",
    "OCRExtraction": {
      "documentType": "CC",
      "documentNumber": "1234567890",
      "firstName": "MARIA",
      "lastName": "LOPEZ GARCIA",
      "barcodeValidation": {
        "verdict": "confirmed",
        "attempts": 1,
        "barcode": {
          "documentNumber": "1234567890",
          "primerNombre": "MARIA",
          "segundoNombre": "ELENA",
          "primerApellido": "LOPEZ",
          "segundoApellido": "GARCIA",
          "gender": "F",
          "dateOfBirth": "15/03/1992",
          "bloodType": "O+",
          "fullName": "MARIA ELENA LOPEZ GARCIA"
        },
        "matchScores": {
          "documentNumber": 1,
          "firstName": 0.98,
          "lastName": 0.97
        },
        "disagreements": []
      }
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 3:00 PM"
  },
  "id": "SA12B"
}
```

#### 401 Unauthorized

Token Bearer ausente ou inválido.

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

Campo obrigatório inválido ou ausente.

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

**Scan Agent** é o ponto de entrada de OCR do SmartScan, usado por fluxos de projeto treinados e integrações diretas de API para extrair campos estruturados de documentos de identidade. Ele complementa o [Scan Prompt](/verifik-pt/ocr-engines/scan-prompt) (prompts flexíveis) e o [Scan Studio](/verifik-pt/ocr-engines/scan-studio) (modelos v3 treinados).

## Validação do código de barras colombiano {#colombian-barcode-validation}

Nos fluxos de **CC** colombiana, a verificação cruzada do código de barras funciona como um **escudo antifraude automatizado**. Se um fraudador apresentar um cartão com o texto da frente adulterado (nome ou número do documento alterado), a validação do código de barras sinaliza automaticamente a divergência (**`verdict: "mismatch"`**) e marca o registro para revisão manual (`NEEDS_MANUAL_VERIFICATION`). Se o próprio código de barras tiver sido adulterado ou corrompido, a decodificação falha (**`verdict: "unreadable"`**).

Ative a validação do código de barras em um destes locais:

1. **Fluxo de projeto** — ative **`colombianBarcodeValidation`** nas configurações do fluxo de projeto SmartScan / SmartEnroll no painel do cliente Verifik.
2. **Corpo da requisição** — envie **`colombianBarcodeValidation: true`** em `POST /v2/ocr/scan-agent` para forçar a leitura nessa chamada (útil para testes ou integrações pontuais de API).

Quando ativada e com uma imagem utilizável do **verso**, a extração por OCR inclui **`barcodeValidation`** com os mesmos vereditos e campos da API de código de barras independente (`decoded` / `unreadable`, ou `confirmed` / `mismatch` / `unreadable` quando o fluxo fornece dados para a verificação cruzada).

Referência da API independente, guia de prevenção a fraudes e regras de cobrança: [Colômbia — Código de barras da Cédula (PDF417)](/verifik-pt/identity-validation/colombia/colombian-cedula-barcode).

## Retenção de dados

Digitalizações não vinculadas a um projeto usam a política de [retenção de dados](/verifik-pt/getting-started/data-retention) da conta. A política padrão é `store`.

| | Resposta imediata | Registro da digitalização salvo |
| --- | --- | --- |
| `url`, `backUrl` | Links `https` que expiram após uma hora. Nunca são URIs `data:`. | Os arquivos de imagem referenciados permanecem apenas pelo tempo em que a política selecionada os retém. |
| Campos extraídos | Valores completos, conforme lidos no documento. | Mascarados nos registros armazenados; após uma limpeza, os campos pessoais retidos mantêm apenas os quatro últimos caracteres. |

Digitalizações do SmartEnroll vinculadas a um registro de aplicativo usam as políticas da conta, do projeto e do fluxo. Uma política superior mais rígida não pode ser flexibilizada por uma configuração inferior. Mudanças de política valem para novas digitalizações; os registros antigos mantêm a regra de retenção atribuída na criação.

## Notas

- A validação do código de barras exige uma imagem nítida do **verso**; envios apenas da frente pulam a etapa do código de barras ou a marcam como **`unreadable`**.
- O uso de créditos segue a configuração do recurso **SmartScan / smartENROLL** (painel do cliente ou Postman). Veja a [visão geral do Smart Scan](/verifik-pt/smart-scan).
- A captura hospedada de documentos também pode executar a validação do código de barras quando o projeto a ativa — veja [Validação de documento do registro de aplicativo](/verifik-pt/resources/document-validations/create-an-app-registration-document-validation#colombian-cedula-barcode).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-agent
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros do corpo: `image`, `backImage`, `documentType`, `template`, `project`, `projectFlow`, `documentValidationId`, `colombianBarcodeValidation`, `barcodeReadAttempts`.
