# Certificado da Contraloría

> O serviço permite verificar o certificado de boa conduta emitido pela Contraloría General da Colômbia informando o tipo e o número do documento, e retorna a data da consulta juntamente com o certificado em PDF codificado em base64.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-comptroller-certificate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/contraloria/certificado`

O serviço permite verificar o certificado de boa conduta emitido pela Contraloría General da Colômbia informando o tipo e o número do documento, e retorna a data da consulta juntamente com o certificado em PDF codificado em base64. Este serviço é ideal para confirmar rapidamente a situação de boa conduta de uma empresa ou pessoa colomb…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parâmetros válidos: CC, CE, PA, PEP. |
| `documentNumber` | `string` | Yes | — | Número do documento da pessoa a ser consultada, sem espaços ou pontos. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1020729123",
    "searchDate": "2022-03-22T15:37:23.487Z",
    "pdfBase64": "data:application/pdf;base64,STRING_BASE_64"
  },
  "signature": {
    "dateTime": "March 22, 2022 4:37 AM",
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

#### 409 (Parâmetros ausentes)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Tipo de documento inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, PEP]"
}
```

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/contraloria/certificado
```

- Parâmetros de consulta: `documentType`, `documentNumber`
