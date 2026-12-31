# Verificação de antecedentes Europol

> Consulta em tempo real à base criminal da Europol usando documentType, documentNumber ou fullName.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/europol-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/europol`

Consulte em tempo real a base de dados de registros criminais da Europol usando documentType com documentNumber, ou fullName isoladamente. As respostas indicam se há correspondência e podem incluir uma URL de referência direta na Europol quando encontrada.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Tipo de documento que se deseja consultar. Example: `CC`. |
| `documentNumber` | `string` | No | — | Número do documento a ser consultado, sem espaços ou pontos. Example: `80251972`. |
| `fullName` | `string` | No | — | Em vez de documentType e documentNumber, é possível enviar diretamente o nome da pessoa/empresa. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInEuropol": true,
    "urlEuropol": "https://eumostwanted.eu/es#/es/node/162"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:40 PM",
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

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

## Referência da API

### Casos de uso

- **Prevenção a fraudes:** identificar pessoas sinalizadas na base criminal da Europol antes de transações sensíveis.
- **Verificação de identidade:** validar a legitimidade dos dados pessoais informados.
- **Conformidade:** apoiar verificações KYC e AML em bancos, finanças e mercado imobiliário.

### Observações

- **Consulta na base da Europol** por documento ou por nome completo.
- **Detecção de correspondências** que pode incluir uma URL direta da Europol quando aplicável.
- **Respostas estruturadas** para integração; com exemplos em JavaScript, Python, PHP e Swift acima.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/europol
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `fullName`
