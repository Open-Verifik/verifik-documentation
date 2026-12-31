# Lista consolidada de sanções do OFSI (Reino Unido)

> Consulte a lista consolidada do Office of Financial Sanctions Implementation (OFSI) e do FCDO do Reino Unido, para conformidade com as sanções SAMLA pós-Brexit.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/uk-ofsi-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/ofsi`

Consulte a lista consolidada do Office of Financial Sanctions Implementation (OFSI) e do FCDO do Reino Unido, para conformidade com as sanções SAMLA pós-Brexit.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome da pessoa ou da empresa (ex.: ROMAN ABRAMOVICH). Example: `ROMAN ARKADYEVICH ABRAMOVICH`. |
| `documentNumber` | `string` | Conditional | — | Número do passaporte, documento nacional de identidade ou registro da empresa. |
| `documentType` | `string` | No | — | Tipo de documento (ex.: PAS, CC). |

### Example Query

```json
{
  "fullName": "ROMAN ARKADYEVICH ABRAMOVICH"
}
```

### Sample Responses

#### 200 (Designated Target Detected)

```json
{
  "data": {
    "fullName": "ROMAN ARKADYEVICH ABRAMOVICH",
    "firstName": "ROMAN",
    "lastName": "ABRAMOVICH",
    "foundInOFSI": true,
    "details": {
      "groupID": "14212",
      "name": "Roman Arkadyevich ABRAMOVICH",
      "nameNonLatinScript": "Роман Аркадьевич Абрамович",
      "regimeName": "Russia (Sanctions) (EU Exit) Regulations 2019",
      "sanctionsImposed": [
        "Asset freeze",
        "Disqualification from acting as a company director",
        "Trust services sanctions",
        "Travel ban"
      ],
      "individualOrEntity": "Individual",
      "dob": "1966-10-24",
      "nationality": "Russia, Israel, Portugal",
      "passportNumber": "4509******",
      "lastUpdated": "2026-04-12"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "DAVID WILLIAMS",
    "firstName": "DAVID",
    "lastName": "WILLIAMS",
    "foundInOFSI": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 21:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

O **Office of Financial Sanctions Implementation (OFSI)**, parte do **HM Treasury**, é o órgão legalmente responsável por implementar e fazer cumprir as sanções financeiras no Reino Unido segundo o **Sanctions and Anti-Money Laundering Act 2018 (SAMLA)**.

As sanções financeiras do Reino Unido se aplicam a todas as pessoas no território e no mar territorial do Reino Unido e a todas as pessoas britânicas (nacionais e entidades constituídas no Reino Unido), onde quer que estejam no mundo. Violações de sanções financeiras são crimes graves, puníveis com até sete anos de prisão e multas civis de até £1 milhão ou 50% do valor da violação.

---

## Regimes de sanções do Reino Unido cobertos

A lista consolidada do OFSI abrange mais de 8.900 pessoas, empresas, navios e aeronaves designados em diferentes regimes geopolíticos e temáticos:

- **Regimes geográficos:** Rússia, Belarus, Irã, Coreia do Norte (RPDC), Síria, Venezuela, Mianmar.
- **Regimes temáticos:** combate global à corrupção, direitos humanos globais (*estilo Magnitsky*), contraterrorismo, cibernético, armas químicas e desinformação.

---

## Referência da API

### Casos de uso

- **Transações financeiras no Reino Unido e em libras:** garanta que pagamentos, empréstimos e depósitos em garantia em GBP ou por câmaras de compensação britânicas não envolvam pessoas designadas.
- **Consultoria corporativa e patrimonial:** consulte beneficiários finais e beneficiários de trusts para cumprir as proibições britânicas sobre serviços fiduciários.
- **Seguros marítimos e aeronáuticos:** evite a subscrição de embarcações e aeronaves incluídas na lista de designados do OFSI.

---

## Testes no sandbox

| Consulta da pessoa | Resultado esperado |
| :--- | :--- |
| `ROMAN ABRAMOVICH` | Correspondência com pessoa designada (`foundInOFSI: true`, congelamento de ativos e inabilitação de diretor). |
| `DAVID WILLIAMS` | Registro limpo (`foundInOFSI: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ofsi
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
