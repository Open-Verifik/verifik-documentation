# México — Validação INE

> Valide uma credencial de eleitor mexicana (INE) no cadastro eleitoral usando CIC, OCR ou clave de elector.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/mexico-ine/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/ine`

Submit an INE identifier to obtain electoral status, validity, emission metadata, and related registry fields when the credential is recognized. The INE nominal list validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Allowed value: INE. Values: `INE`. |
| `documentNumber` | `string` | Yes | — | CIC (cic, 9 digits), OCR (ocr, 13 digits), or clave de elector (elector_key, 18 alphanumeric uppercase). Example: `187639699`. |
| `citizenIdentifier` | `string` | No | — | Citizen identifier (citizen_identifier, 9 digits) from the back of the card. Needed for models E–H with CIC. Example: `031206745`. |
| `emissionNumber` | `string` | No | — | Emission number (emission_number, 1–2 digits). Needed for model C. |
| `model` | `string` | No | — | Optional card model hint: C, D, E, F, G, or H. |

### Example Query

```json
{
  "documentType": "INE",
  "documentNumber": "187639699",
  "citizenIdentifier": "031206745",
  "emissionNumber": "1",
  "model": "E"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cic": "187639699",
    "documentNumber": "187639699",
    "documentType": "INE",
    "electorKey": "CSFTGV76061131H400",
    "emissionNumber": "1",
    "emissionYear": "2018",
    "federalDistrict": "04",
    "identifierType": "cic",
    "localDistrict": "03",
    "message": "Vigente como medio de identificacion y puede votar",
    "messageCode": "3",
    "ocr": "0276031206745",
    "registrationYear": "2010",
    "status": "OK",
    "validity": "31 de diciembre de 2030"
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
  "message": "missing documentNumber\n"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

Valide uma **INE** mexicana (*Credencial para Votar*) no cadastro eleitoral. Envie `documentType=INE` e um identificador principal em `documentNumber`. A API detecta automaticamente se o valor é um **CIC** (`cic`, 9 dígitos), um **OCR** (`ocr`, 13 dígitos) ou uma **clave de elector** (`elector_key`, 18 caracteres alfanuméricos em maiúsculas).

Campos opcionais cobrem combinações por modelo usadas pela validação da lista nominal do INE:

- **`citizenIdentifier`** (`citizen_identifier`, 9 dígitos) — necessário para modelos **E, F, G, H** com CIC
- **`emissionNumber`** (`emission_number`, 1–2 dígitos) — necessário para o modelo **C** com OCR e clave de elector
- **`model`** — dica opcional (`C`–`H`) para selecionar a combinação correta

Para consulta por **CURP**, use **[Cidadão mexicano (CURP)](/verifik-pt/identity/mexico)** (`v2/mx/curp`). Para extrair campos de imagens da INE, use **[México — OCR INE](/verifik-pt/identity/mexico-ine-ocr)** (`v2/mx/ine/ocr`).

## Referência da API

### Observações

- `documentType` deve ser `INE`.
- `documentNumber` detecta automaticamente CIC (`cic`, 9 dígitos), OCR (`ocr`, 13 dígitos) ou clave de elector (`elector_key`, 18 caracteres alfanuméricos maiúsculos).
- `citizenIdentifier` (`citizen_identifier`) tem 9 dígitos. `emissionNumber` (`emission_number`) tem 1 a 2 dígitos. Formatos inválidos são rejeitados antes de qualquer cobrança.
- Os modelos E a H normalmente exigem `citizenIdentifier` com o CIC; o modelo C exige `emissionNumber` com OCR e clave de elector.
- A validação na lista nominal do INE pode levar cerca de 50 segundos. Defina o tempo limite da requisição no cliente para pelo menos 60 segundos.
- Respostas **4xx** e **5xx** não são cobradas. Somente um **200** bem-sucedido é cobrado, inclusive com veredito eleitoral negativo.
- Negative electoral verdicts (for example not vigente) still return HTTP **200** with `status` and `message` reflecting the registry result.
- Se a consulta não puder ser concluída a tempo ou o serviço estiver temporariamente indisponível, a API retorna um **409** que permite nova tentativa, com a mensagem `Endpoint timed out, try again later.` Tentar novamente mais tarde é seguro e não gera cobrança em dobro.
- Dados de teste do sandbox: `187639699`, `0276031206745`, `CSFTGV76061131H400`. O documento `900404019` retorna **404**.
- Related: [Mexican Citizen (CURP)](/verifik-pt/identity/mexico), [Mexico — INE OCR](/verifik-pt/identity/mexico-ine-ocr).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/mx/ine
```

- Query params: `documentType`, `documentNumber`, `citizenIdentifier`, `emissionNumber`, `model`
