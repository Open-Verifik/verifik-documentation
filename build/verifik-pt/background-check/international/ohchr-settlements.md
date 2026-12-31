# Empresas ligadas a assentamentos na Cisjordânia segundo o ACNUDH

> Consulte se uma pessoa ou organização consta em Empresas ligadas a assentamentos na Cisjordânia segundo o ACNUDH, lista publicada por o Alto Comissariado das Nações Unidas para os Direitos Humanos.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/ohchr-settlements/

### Endpoint

**GET** `https://api.verifik.co/v2/ohchr-settlements`

Uma resposta bem-sucedida devolve data.fullName, data.firstName e data.lastName quando a fonte separa o nome, data.documentNumber se você o enviou, data.foundInOhchrSettlements e data.details. Em uma correspondência, details inclui o nome da empresa, a autoridade, o motivo da exclusão, o status e as datas pertinentes. O objeto signatur…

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
    "foundInOhchrSettlements": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "OHCHR Companies Linked to Settlements in the West Bank",
      "sourceList": "ohchr-settlements",
      "authority": "the Office of the United Nations High Commissioner for Human Rights",
      "ground": "Exclusion",
      "status": "Excluded",
      "fromDate": "2024-01-01"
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
    "foundInOhchrSettlements": false,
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

Consulte se uma pessoa ou organização consta em **Empresas ligadas a assentamentos na Cisjordânia segundo o ACNUDH**. O Alto Comissariado das Nações Unidas para os Direitos Humanos publica esta lista para as Nações Unidas.

O ACNUDH publica uma base de dados de empresas envolvidas em atividades especificadas ligadas a assentamentos no Território Palestino Ocupado. Uma correspondência significa que o nome consultado aparece nessa base.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInOhchrSettlements` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui o nome da empresa, a autoridade, o motivo da exclusão, o status e as datas pertinentes. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Casos de uso

- **Triagem de exclusões:** Verifique se uma empresa está excluída, em observação ou de outro modo restrita nesta lista.
- **Investimento e cadeia de suprimentos:** Use o resultado antes de uma posição, um mandato ou um contrato.
- **Registro:** Guarde a resposta certificada no processo de investimento ou de fornecedor.

### Observações

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInOhchrSettlements` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ohchr-settlements
```

- Parâmetros de consulta: `fullName`, `documentNumber`
