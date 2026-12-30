# Lista de alerta ao investidor da Comissão de Valores da Malásia

> Consulte se uma pessoa ou organização consta em Lista de alerta ao investidor da Comissão de Valores da Malásia, lista publicada por a Securities Commission Malaysia.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/malaysia-sc-investor-alert/

### Endpoint

**GET** `https://api.verifik.co/v2/malaysia-sc-investor-alert`

Uma resposta bem-sucedida devolve data.fullName, data.firstName e data.lastName quando a fonte separa o nome, data.documentNumber se você o enviou, data.foundInMalaysiaScInvestorAlert e data.details. Em uma correspondência, details inclui a parte nomeada, a autoridade que emitiu o alerta, a data do alerta e a atividade descrita. O obje…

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
    "foundInMalaysiaScInvestorAlert": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Malaysia Securities Commission Investor Alert List",
      "sourceList": "malaysia-sc-investor-alert",
      "authority": "the Securities Commission Malaysia",
      "warningDate": "2024-06-15",
      "activity": "Unauthorized activity",
      "summary": "Sample match payload for this public warning list."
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
    "foundInMalaysiaScInvestorAlert": false,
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

Consulte se uma pessoa ou organização consta em **Lista de alerta ao investidor da Comissão de Valores da Malásia**. A Securities Commission Malaysia publica esta lista para a Malásia.

A lista de alerta ao investidor nomeia pessoas e entidades não autorizadas a oferecer valores mobiliários, derivativos ou serviços conexos na Malásia.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInMalaysiaScInvestorAlert` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui a parte nomeada, a autoridade que emitiu o alerta, a data do alerta e a atividade descrita. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Casos de uso

- **Proteção do consumidor:** Verifique se uma empresa consta nesta lista pública de alertas antes de um cliente enviar fundos.
- **Prevenção de fraude:** Revise avisos de atividade não autorizada ao cadastrar um intermediário financeiro.
- **Registro:** Guarde a resposta certificada no processo de cadastro.

### Observações

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInMalaysiaScInvestorAlert` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/malaysia-sc-investor-alert
```

- Parâmetros de consulta: `fullName`, `documentNumber`
