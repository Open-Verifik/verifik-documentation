# Inabilitações AECA da DDTC dos EUA

> Consulte se uma pessoa ou organização consta em Inabilitações AECA da DDTC dos EUA, lista publicada por a Directorate of Defense Trade Controls (DDTC).
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/ddtc-aeca-debarments/

### Endpoint

**GET** `https://api.verifik.co/v2/ddtc-aeca-debarments`

Uma resposta bem-sucedida devolve data.fullName, data.firstName e data.lastName quando a fonte separa o nome, data.documentNumber se você o enviou, data.foundInDdtcAecaDebarments e data.details. Em uma correspondência, details inclui o nome da parte, a autoridade, o período de inelegibilidade e o motivo indicado. O objeto signature inc…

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
    "foundInDdtcAecaDebarments": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "US DDTC AECA Debarments",
      "sourceList": "ddtc-aeca-debarments",
      "authority": "the Directorate of Defense Trade Controls",
      "ineligibleFrom": "2024-01-01",
      "ineligibleTo": "2027-01-01",
      "reason": "Sample debarment record."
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
    "foundInDdtcAecaDebarments": false,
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

Consulte se uma pessoa ou organização consta em **Inabilitações AECA da DDTC dos EUA**. A Directorate of Defense Trade Controls (DDTC) publica esta lista para os Estados Unidos.

As inabilitações AECA impedem uma pessoa ou entidade de participar do comércio de defesa dos EUA após condenação qualificada ou outra inabilitação prevista na Arms Export Control Act.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInDdtcAecaDebarments` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui o nome da parte, a autoridade, o período de inelegibilidade e o motivo indicado. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Casos de uso

- **Triagem de compras:** Verifique fornecedores e contratados antes da adjudicação ou do pagamento.
- **Acesso ao mercado:** Confirme se uma parte está impedida da atividade coberta por esta lista.
- **Registro:** Guarde a resposta certificada no processo de compra.

### Observações

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInDdtcAecaDebarments` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ddtc-aeca-debarments
```

- Parâmetros de consulta: `fullName`, `documentNumber`
