# Mais procurados das Filipinas – região da Cordilheira

> Consulte se uma pessoa ou organização consta em Mais procurados das Filipinas – região da Cordilheira, lista publicada por a Polícia Nacional das Filipinas, região da Cordilheira.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/philippines-procor-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/philippines-procor-wanted`

Uma resposta bem-sucedida devolve data.fullName, data.firstName e data.lastName quando a fonte separa o nome, data.documentNumber se você o enviou, data.foundInPhilippinesProcorWanted e data.details. Em uma correspondência, details inclui o nome listado, a autoridade que publica, o tipo de aviso e as observações. O objeto signature inc…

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
    "foundInPhilippinesProcorWanted": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Philippines Most Wanted – Cordillera Region",
      "sourceList": "philippines-procor-wanted",
      "agency": "the Philippine National Police, Cordillera region",
      "noticeType": "Wanted notice",
      "remarks": "Sample match payload for this wanted list."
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
    "foundInPhilippinesProcorWanted": false,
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

Consulte se uma pessoa ou organização consta em **Mais procurados das Filipinas – região da Cordilheira**. A Polícia Nacional das Filipinas, região da Cordilheira publica esta lista para as Filipinas.

A polícia regional da Cordilheira publica uma lista dos mais procurados dessa região. Uma correspondência significa que o nome consultado aparece nessa lista pública.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInPhilippinesProcorWanted` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui o nome listado, a autoridade que publica, o tipo de aviso e as observações. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Casos de uso

- **Triagem policial:** Verifique se uma pessoa consta como procurada por esta autoridade.
- **Diligência reforçada:** Revise um nome que coincida com um aviso público de procura antes de seguir.
- **Registro:** Guarde a resposta certificada no arquivo de triagem.

### Observações

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInPhilippinesProcorWanted` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/philippines-procor-wanted
```

- Parâmetros de consulta: `fullName`, `documentNumber`
