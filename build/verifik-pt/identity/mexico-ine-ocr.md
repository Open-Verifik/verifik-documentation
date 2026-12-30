# México — OCR INE

> Extraia campos pessoais e da credencial a partir de imagens frente/verso da INE mexicana via OCR.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/mexico-ine-ocr/

### Endpoint

**POST** `https://api.verifik.co/v2/mx/ine/ocr`

Submit front (and optional back) images. Verifik runs OCR, then the INE nominal list validation on the extracted numbers, and returns nested ocr + validation + validateParamsUsed. A validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `front` | `string` | Yes | — | Front image as a public URL or base64 string (with or without data: prefix). Supported: JPG, JPEG, PNG, GIF, PDF. Example: `https://example.com/ine-front.jpg`. |
| `back` | `string` | No | — | Back image as a public URL or base64 string. Improves OCR accuracy. Example: `https://example.com/ine-back.jpg`. |

### Example Request Body

```json
{
  "front": "https://example.com/ine-front.jpg",
  "back": "https://example.com/ine-back.jpg"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ocr": {
      "cic": "187639699",
      "citizenIdentifier": "031206745",
      "curp": "MAFC760611MYNRLR03",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "fullName": "CARLA ISABEL MARTINEZ FERNANDEZ",
      "ocr": "0276031206745",
      "subType": "E",
      "type": "INE"
    },
    "validation": {
      "cic": "187639699",
      "documentNumber": "187639699",
      "documentType": "INE",
      "status": "OK",
      "validity": "31 de diciembre de 2030"
    },
    "validateParamsUsed": {
      "documentType": "INE",
      "documentNumber": "187639699",
      "ocr": "0276031206745",
      "citizenIdentifier": "031206745",
      "model": "E"
    }
  },
  "signature": {
    "dateTime": "July 14, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "front is required"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

Extraia campos de uma **INE** mexicana (*Credencial para Votar*) usando imagens da frente e, opcionalmente, do verso. Envie JSON com:

- **`front`** (obrigatório) — URL pública ou imagem/PDF em base64 da frente
- **`back`** (opcional) — URL pública ou base64 do verso; melhora a precisão de CIC, OCR e MRZ

Retorna nomes, CURP, clave de elector, CIC, OCR, endereço, validade e metadados quando a extração é bem-sucedida.

Para validar o status eleitoral por identificador, use **[México — Validação INE](/verifik-pt/identity/mexico-ine)** (`v2/mx/ine`). Para CURP, use **[Cidadão mexicano (CURP)](/verifik-pt/identity/mexico)** (`v2/mx/curp`).

## Referência da API

### Observações

- `front` is required; `back` is optional but recommended for CIC, OCR, citizen identifier, and MRZ fields.
- Images may be public URLs or base64 (with or without `data:` prefix). Supported formats: JPG, JPEG, PNG, GIF, PDF.
- Os identificadores enviados à validação na lista nominal do INE usam estes formatos: `cic` e `citizen_identifier` têm 9 dígitos, `ocr` tem 13 dígitos, `elector_key` tem 18 caracteres alfanuméricos maiúsculos e `emission_number` tem 1 a 2 dígitos. Formatos inválidos são rejeitados antes de qualquer cobrança.
- A validação na lista nominal do INE pode levar cerca de 50 segundos. Defina o tempo limite da requisição no cliente para pelo menos 60 segundos.
- Cobrado como **`mexico_api_ine_ocr`** uma única vez pelo OCR da Verifik combinado com a validação na lista nominal do INE, e somente em caso de **200** bem-sucedido (inclusive com veredito eleitoral negativo). Respostas **4xx** e **5xx** não são cobradas.
- Se a consulta não puder ser concluída a tempo ou o serviço estiver temporariamente indisponível, a API retorna um **409** que permite nova tentativa, com a mensagem `Endpoint timed out, try again later.` Tentar novamente mais tarde é seguro e não gera cobrança em dobro.
- Sandbox: any valid `front` string returns a fixture; a `front` value containing `404` returns **404**.
- Related: [Mexico — INE Validation](/verifik-pt/identity/mexico-ine), [Mexican Citizen (CURP)](/verifik-pt/identity/mexico).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/mx/ine/ocr
```

- Parâmetros do corpo: `front`, `back`
