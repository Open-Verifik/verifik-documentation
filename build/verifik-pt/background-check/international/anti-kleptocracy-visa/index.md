# Restrições de visto por anticorrupção e direitos humanos

> Consulte se uma pessoa ou organização consta em Restrições de visto por anticorrupção e direitos humanos, lista publicada por o Departamento de Estado dos EUA.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/anti-kleptocracy-visa/

### Endpoint

**GET** `https://api.verifik.co/v2/anti-kleptocracy-visa`

Uma resposta bem-sucedida devolve data.fullName, data.firstName e data.lastName quando a fonte separa o nome, data.documentNumber se você o enviou, data.foundInAntiKleptocracyVisa e data.details. Em uma correspondência, details inclui o nome listado, o programa de restrição, a autoridade emissora e as observações. O objeto signature in…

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
    "foundInAntiKleptocracyVisa": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Anti-Kleptocracy and Human Rights Visa Restrictions",
      "sourceList": "anti-kleptocracy-visa",
      "program": "Anti-Kleptocracy and Human Rights Visa Restrictions",
      "authority": "the U.S. Department of State",
      "restriction": "Visa restriction",
      "remarks": "Sample visa-restriction payload."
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
    "foundInAntiKleptocracyVisa": false,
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

Consulte se uma pessoa ou organização consta em **Restrições de visto por anticorrupção e direitos humanos**. O Departamento de Estado dos EUA publica esta lista para os Estados Unidos.

A lista nomeia agentes públicos estrangeiros e, com frequência, seus familiares imediatos, com restrição pública de visto americano por anticorrupção ou graves violações de direitos humanos.

Envie `fullName`, `documentNumber` ou ambos. Pelo menos um dos dois é obrigatório. A resposta define `foundInAntiKleptocracyVisa` como `true` quando a consulta corresponde a um registro publicado e como `false` quando não corresponde. Em uma correspondência, `details` inclui o nome listado, o programa de restrição, a autoridade emissora e as observações. Use o resultado em KYC, PLD/CFT, cadastro de fornecedores e triagem de pagamentos. Revise cada correspondência antes de depender dela. Esta chamada não substitui a lista oficial e não é uma determinação legal.

## Referência da API

### Casos de uso

- **Triagem de viagens e vistos:** Consulte uma pessoa nesta lista publicada de restrições de visto.
- **Programas de sanções:** Use o resultado quando um programa de conformidade mencionar proibições de visto.
- **Registro:** Guarde a resposta certificada com os demais resultados de triagem.

### Observações

- Envie `fullName` ou `documentNumber`. Pelo menos um é obrigatório. Se ambos faltarem, a API retorna HTTP 409 com o código `MissingParameter` e a mensagem `Either fullName or documentNumber must be provided`.
- `foundInAntiKleptocracyVisa` é `true` quando a consulta corresponde a um registro desta lista e `false` quando não corresponde. `details` é um objeto vazio quando não há correspondência.
- O exemplo de correspondência mostra a forma da resposta. Uma correspondência real devolve os atributos publicados para esse registro nesta lista.
- Uma correspondência é um resultado de triagem para revisão de conformidade. Não é uma determinação legal e não substitui a fonte oficial.
- Autentique com um JWT Bearer no cabeçalho `Authorization`.
- O resultado reflete a lista no momento da chamada. Faça uma nova solicitação quando precisar de um resultado posterior.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/anti-kleptocracy-visa
```

- Parâmetros de consulta: `fullName`, `documentNumber`
