# Lista de serviços financeiros ilegais da AMF da França

> Consulte se uma pessoa ou organização consta em Lista de serviços financeiros ilegais da AMF da França, lista publicada por a Autorité des marchés financiers (AMF).
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/france-amf-blacklist/

### Endpoint

**GET** `https://api.verifik.co/v2/france-amf-blacklist`

Uma resposta bem-sucedida devolve data.fullName, data.firstName e data.lastName quando a fonte separa o nome, data.documentNumber se você o enviou, data.foundInFranceAmfBlacklist e data.details. Em uma correspondência, details inclui a parte nomeada, a autoridade que emitiu o alerta, a data do alerta e a atividade descrita. O objeto si…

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
    "foundInFranceAmfBlacklist": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "France AMF Illegal Financial Services List",
      "sourceList": "france-amf-blacklist",
      "authority": "the Autorité des marchés financiers",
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
    "foundInFranceAmfBlacklist": false,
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

Consulte se uma pessoa ou organização consta em **Lista de serviços financeiros ilegais da AMF da França**. A Autorité des marchés financiers (AMF) publica esta lista para a França.

A lista negra da AMF nomeia pessoas e sites que oferecem na França serviços de investimento, criptoativos ou outros serviços financeiros não autorizados.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInFranceAmfBlacklist` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui a parte nomeada, a autoridade que emitiu o alerta, a data do alerta e a atividade descrita. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Casos de uso

- **Proteção do consumidor:** Verifique se uma empresa consta nesta lista pública de alertas antes de um cliente enviar fundos.
- **Prevenção de fraude:** Revise avisos de atividade não autorizada ao cadastrar um intermediário financeiro.
- **Registro:** Guarde a resposta certificada no processo de cadastro.

### Observações

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInFranceAmfBlacklist` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/france-amf-blacklist
```

- Parâmetros de consulta: `fullName`, `documentNumber`
