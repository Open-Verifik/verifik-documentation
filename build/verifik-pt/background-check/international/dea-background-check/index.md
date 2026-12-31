# Verificação de antecedentes DEA

> Consulta à lista de vigilância da DEA (EUA).
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/dea-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/dea`

Rastreie pessoas físicas ou jurídicas na lista de vigilância da Drug Enforcement Administration (DEA) dos EUA usando documentType e documentNumber, ou fullName. A API retorna se houve correspondência e, quando aplicável, uma URL para o registro oficial da DEA.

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
    "foundInDEA": true,
    "urlDEA": "https://www.dea.gov/fugitives/ismael-zambada-garcia"
  },
  "signature": {
    "dateTime": "June 28, 2022 11:41 AM",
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

- **Conformidade regulatória:** triagem de sinalizações relacionadas à DEA conforme normas federais dos EUA.
- **Prevenção a fraudes:** identificação de risco vinculado a registros de combate a substâncias controladas.
- **KYC e AML:** apoio a programas de saúde, farmacêutico, logística e finanças.

### Observações

- Retorna `foundInDEA` e, opcionalmente, `urlDEA` quando há referência pública da DEA.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/dea
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `fullName`
