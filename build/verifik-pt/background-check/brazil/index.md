# Verificação de antecedentes (CPF)

> Realize verificações de antecedentes de pessoas físicas brasileiras usando CPF.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/background-check`

Triagem de antecedentes individual no Brasil usando CPF e data de nascimento. Uma resposta bem-sucedida inclui campos relacionados à identidade e, quando o provedor de dados o disponibiliza, um relatório PDF codificado em base64. Indicado para triagem de candidatos, due diligence e conformidade; trate o PDF e os metadados de acordo com…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parâmetro permitido: CPF. |
| `documentNumber` | `string` | Yes | — | Número do documento da pessoa a ser consultada. Example: `012.345.678-01`. |
| `dateOfBirth` | `string` | Yes | — | Data de nascimento da pessoa a ser consultada, formato válido: dd/mm/aaaa. Example: `17/02/2002`. |

### Example Query

```json
{
  "documentType": "CPF",
  "documentNumber": "012.345.678-01",
  "dateOfBirth": "17/02/2002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "012.345.678-01",
    "firstName": "João",
    "lastName": "Silva",
    "fullName": "João Silva",
    "dateOfBirth": "17/02/2002",
    "certificationNumber": "123456789",
    "canIssueReports": true,
    "associatedNames": [
      "João Silva Santos"
    ],
    "pdfReport": "base64_encoded_pdf_content",
    "status": "clear"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
}
```

#### 409 (Tipo inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CPF]"
}
```

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

## Referência da API

### Recursos

-   **Verificação de CPF**: valida a autenticidade de documentos CPF brasileiros.
-   **Dados completos de antecedentes**: retorna nome completo, detalhes do documento, número de certificação e relatório em PDF.
-   **Resposta estruturada**: formato de dados organizado para fácil integração.
-   **Múltiplas linguagens de programação**: suporte para JavaScript, Python, PHP e Swift.
-   **Tratamento de erros**: respostas de erro abrangentes para diversos cenários.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/br/background-check
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `dateOfBirth`
