# Sanções administrativas de Luxemburgo

> Consulte se uma pessoa ou organização consta em Sanções administrativas de Luxemburgo, lista publicada por a Commission de Surveillance du Secteur Financier (CSSF).
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/luxembourg-cssf-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/luxembourg-cssf-sanctions`

Uma resposta bem-sucedida devolve data.fullName, data.firstName e data.lastName quando a fonte separa o nome, data.documentNumber se você o enviou, data.foundInLuxembourgCssfSanctions e data.details. Em uma correspondência, details inclui o nome da parte, o regulador, o tipo de ação, a data e um resumo breve. O objeto signature inclui…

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
    "foundInLuxembourgCssfSanctions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Luxembourg Administrative Sanctions",
      "sourceList": "luxembourg-cssf-sanctions",
      "regulator": "the Commission de Surveillance du Secteur Financier",
      "actionType": "Enforcement action",
      "actionDate": "2024-06-15",
      "summary": "Sample match payload for this regulatory list."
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
    "foundInLuxembourgCssfSanctions": false,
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

Consulte se uma pessoa ou organização consta em **Sanções administrativas de Luxemburgo**. A Commission de Surveillance du Secteur Financier (CSSF) publica esta lista para Luxemburgo.

A CSSF publica sanções administrativas aplicadas a entidades e pessoas supervisionadas do setor financeiro de Luxemburgo.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInLuxembourgCssfSanctions` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui o nome da parte, o regulador, o tipo de ação, a data e um resumo breve. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Casos de uso

- **Triagem supervisora:** Consulte empresas, diretores e contrapartes nas ações publicadas por este regulador.
- **Diligência no setor financeiro:** Use o resultado ao cadastrar um correspondente, intermediário ou fornecedor.
- **Evidência de política:** Guarde a resposta certificada quando o procedimento exigir esta fonte.

### Observações

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInLuxembourgCssfSanctions` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/luxembourg-cssf-sanctions
```

- Parâmetros de consulta: `fullName`, `documentNumber`
