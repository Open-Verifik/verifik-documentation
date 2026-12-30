# Listas de terrorismo e financiamento do terrorismo do Cazaquistão

> Consulte se uma pessoa ou organização consta em Listas de terrorismo e financiamento do terrorismo do Cazaquistão, lista publicada por a Agência de Monitoramento Financeiro do Cazaquistão.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/kazakhstan-afm-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/kazakhstan-afm-sanctions`

Uma resposta bem-sucedida devolve data.fullName, data.firstName e data.lastName quando a fonte separa o nome, data.documentNumber se você o enviou, data.foundInKazakhstanAfmSanctions e data.details. Em uma correspondência, details inclui o nome designado, a autoridade, a data da designação, os aliases quando a fonte os informa e as obs…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome legal completo da pessoa ou denominação da organização. Obrigatório quando documentNumber não é enviado. Example: `SAMPLE DESIGNATED NAME`. |
| `documentNumber` | `string` | Conditional | — | Número de identificação ou de registro societário, sem espaços. Obrigatório quando fullName não é enviado. Example: `A1234567`. |

### Example Query

```json
{
  "fullName": "SAMPLE DESIGNATED NAME",
  "documentNumber": "A1234567"
}
```

### Sample Responses

#### 200 (Correspondência)

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInKazakhstanAfmSanctions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Kazakh Terrorist and Terror Financing Lists",
      "sourceList": "kazakhstan-afm-sanctions",
      "authority": "the Financial Monitoring Agency of Kazakhstan",
      "designationDate": "2024-01-01",
      "aliases": [
        "SAMPLE ALIAS"
      ],
      "remarks": "Sample designation payload."
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sem correspondência)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInKazakhstanAfmSanctions": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetros ausentes)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

Consulte se uma pessoa ou organização consta em **Listas de terrorismo e financiamento do terrorismo do Cazaquistão**. A Agência de Monitoramento Financeiro do Cazaquistão publica esta lista para o Cazaquistão.

A autoridade de monitoramento financeiro do Cazaquistão publica listas de terrorismo e de financiamento do terrorismo usadas para sanções financeiras direcionadas nacionais.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInKazakhstanAfmSanctions` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui o nome designado, a autoridade, a data da designação, os aliases quando a fonte os informa e as observações. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Casos de uso

- **Triagem de designações terroristas:** Consulte partes nesta lista publicada de designações.
- **Controles de CFT:** Use o resultado na triagem de pagamentos e em revisões de financiamento do terrorismo.
- **Escalonamento:** Encaminhe uma correspondência à conformidade antes de seguir.

### Observações

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInKazakhstanAfmSanctions` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/kazakhstan-afm-sanctions
```

- Parâmetros de consulta: `fullName`, `documentNumber`
