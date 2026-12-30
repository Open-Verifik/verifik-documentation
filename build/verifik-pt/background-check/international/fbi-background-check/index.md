# Verificação de antecedentes FBI

> Consulta a registros públicos do FBI.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/fbi-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/fbi`

Pesquise registros publicados pelo FBI usando documentType e documentNumber, ou fullName. Quando há correspondência, a resposta pode incluir campos de identidade e uma URL pública do FBI para o sujeito.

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
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": [
      "WILVER",
      "VILLEGAS",
      "PALOMINO"
    ],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

## Referência da API

### Casos de uso

- **Verificação de identidade:** validar documentos com base em informações publicadas pelo FBI.
- **Conformidade:** apoiar triagens para cargos ou transações sensíveis.
- **Prevenção a fraudes:** confirmar identidades antes de estabelecer relacionamentos.

### Observações

- Retorna `foundInFBI` e, opcionalmente, `urlFBI` quando há página pública do FBI aplicável.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/fbi
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `fullName`
