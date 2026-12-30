# Global - Presença on-line por telefone

> Presença online de um número de telefone em qualquer país via GET ou POST /v2/look-ups/phone-social: os serviços online em que o número está cadastrado. Preço fixo por consulta bem-sucedida.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/phone-social/

### Endpoint

**GET** `https://api.verifik.co/v2/look-ups/phone-social`

O serviço Phone Social retorna os serviços online (mensagens, redes sociais, comércio e similares) em que um número de telefone de qualquer país está cadastrado. Ele não retorna nome do titular, gênero, endereços nem dados da linha. Envie countryCode (código numérico do país) e phone (número nacional, sem código do país) via GET (consulta) ou POST (corpo JSON).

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
    "countryCode": "57",
    "internetAddresses": [
      {
        "caption": null,
        "id": "whatsapp",
        "service": "whatsapp",
        "type": "internet"
      },
      {
        "caption": null,
        "id": "amazon",
        "service": "amazon",
        "type": "internet"
      }
    ],
    "phone": "3006094511",
    "phones": [
      {
        "countryCode": "CO",
        "dialingCode": 57,
        "e164Format": "+573006094511",
        "nationalFormat": "3006094511"
      }
    ],
    "registeredServicesCount": 2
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

**Preço fixo por consulta bem-sucedida** — o mesmo do componente **Presença online** do [Phone Lookup](/verifik-pt/identity/phone-lookup). Use este endpoint quando precisar apenas desses dados e quiser um custo previsível por chamada. Um **404** (nada encontrado) nunca é cobrado.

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
- Um número sem serviços online cadastrados retorna **404** e não é cobrado.
- **Preço fixo** por consulta bem-sucedida. Um **404** significa que nada foi encontrado e **nunca é cobrado**.
- A requisição responde em até 55 segundos. Uma consulta lenta retorna **409** com `Endpoint timed out, try again later.` e não é cobrada.
- Este endpoint **não** prova que quem chama é dono do aparelho. Para verificação por OTP, use as [validações de telefone](/verifik-pt/resources/phone-validations).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/look-ups/phone-social
```

- Parâmetros de consulta: `countryCode`, `phone`
