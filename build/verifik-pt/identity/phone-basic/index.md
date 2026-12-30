# Global - Dados básicos do telefone

> Dados da linha de um número de telefone em qualquer país via GET ou POST /v2/look-ups/phone-basic: operadora, tipo de linha, atividade e sinais de portabilidade. Preço fixo por consulta bem-sucedida.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/phone-basic/

### Endpoint

**GET** `https://api.verifik.co/v2/look-ups/phone-basic`

O serviço Phone Basic retorna os dados da linha de um número móvel ou fixo de qualquer país: operadora atual e original, tipo de linha, tipo de SIM, se a linha está ativa e sinais de portabilidade. Ele não retorna nome do titular, gênero, endereços nem presença online. Envie countryCode (código numérico do país) e phone (número nacional, sem código…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | Código de discagem numérico, não ISO2. Exemplo: 57 para a Colômbia, 1 para os Estados Unidos. |
| `phone` | `string` | Yes | — | Número nacional da linha a consultar, sem o código do país, espaços ou pontuação. Example: `3006094511`. |

### Example Query

```json
{
  "countryCode": "57",
  "phone": "3006094511"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "about": "Carrier X",
    "countryCode": "57",
    "lineDetails": {
      "activeSinceDays": 900,
      "carrier": "Carrier X",
      "isActive": true,
      "isDisposable": false,
      "isPorted": true,
      "lastPortedDate": "2023-11-02T14:20:00Z",
      "lineType": "MOBILE",
      "numberOfPorts": 1,
      "originalCarrier": "Carrier Y",
      "simType": "POSTPAID"
    },
    "phone": "3006094511",
    "phones": [
      {
        "countryCode": "CO",
        "dialingCode": 57,
        "e164Format": "+573006094511",
        "nationalFormat": "3006094511"
      }
    ]
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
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

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409 (Upstream Unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

## Referência da API

#### Preços

**Preço fixo por consulta bem-sucedida** — o mesmo do componente **Dados da linha** do [Phone Lookup](/verifik-pt/identity/phone-lookup). Use este endpoint quando precisar apenas desses dados e quiser um custo previsível por chamada. Um **404** (nada encontrado) nunca é cobrado.

A [consulta de telefone](/verifik-pt/identity/phone-lookup) (`/v2/look-ups/phone`) retorna identidade, detalhes da linha e presença online juntos, com **preço dinâmico** (você paga por cada componente retornado). Os endpoints de componente único são:

| Endpoint | Retorna | Preço |
| --- | --- | --- |
| [`/v2/look-ups/id-enrichment`](/verifik-pt/identity/phone-identity-enrichment) | Identidade do titular: `name`, `gender`, `addresses` | Fixo |
| [`/v2/look-ups/phone-basic`](/verifik-pt/identity/phone-basic) | Detalhes da linha: operadora, tipo, atividade, portabilidade | Fixo |
| [`/v2/look-ups/phone-social`](/verifik-pt/identity/phone-social) | Presença on-line: serviços on-line cadastrados | Fixo |
| [`/v2/look-ups/phone`](/verifik-pt/identity/phone-lookup) | Todos os anteriores, quando disponíveis | Dinâmico (soma dos componentes retornados) |

Os preços por plano estão na página de preços do seu painel.

### Notas

- **GET** e **POST** são aceitos. O POST aceita os mesmos campos em um corpo JSON.
- `countryCode` é o **código de discagem numérico** (por exemplo `57`), não um código de país ISO2 como `CO`.
- Envie `phone` **apenas como número nacional**: não repita o código do país.
- Os campos de `lineDetails` podem ser `null` quando desconhecidos para o número. `about` repete o nome da operadora para compatibilidade com o Phone Lookup.
- **Preço fixo** por consulta bem-sucedida. Um **404** significa que nada foi encontrado e **nunca é cobrado**.
- A requisição responde em até 55 segundos. Uma consulta lenta retorna **409** com `Endpoint timed out, try again later.` e não é cobrada.
- Este endpoint **não** prova que quem chama é dono do aparelho. Para verificação por OTP, use as [validações de telefone](/verifik-pt/resources/phone-validations).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/look-ups/phone-basic
```

- Parâmetros de consulta: `countryCode`, `phone`
