# Sanções e medidas de execução da SEC (EUA)

> Consulte pessoas e entidades nas ações de fiscalização da U.S. Securities and Exchange Commission, suspensões de negociação e na lista de alertas PAUSE.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/sec-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/sec`

*Rota alternativa:* GET https://api.verifik.co/v2/sec-sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome da pessoa (executivo, corretor, consultor) ou da pessoa jurídica registrada. Obrigatório se os parâmetros do documento não forem informados. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número de identificação fiscal ou código de registro da empresa. Obrigatório se fullName não for informado. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ex.: EIN, PAS, CC). Padrão: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Enforcement Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSEC": true,
    "details": {
      "id": "us-sec-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "LOPEZ GARCIA CAPITAL CORP",
      "addresses": "100 Wall Street, New York, NY",
      "phones": "+1-800-555-0199",
      "emails": "compliance@sample-sec-entity.com",
      "sanctions": "SEC PAUSE Alert and Enforcement Action",
      "dataset": "us_sec_pause",
      "firstSeen": "2019-02-14",
      "lastSeen": "2024-01-01"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInSEC": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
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

A **U.S. Securities and Exchange Commission (SEC)** é o órgão regulador federal responsável por proteger investidores, manter mercados justos, ordenados e eficientes e facilitar a formação de capital.

O registro de fiscalização da SEC acompanha ações civis de injunção, processos administrativos, suspensões de negociação e a **lista PAUSE** (*Public Alert: Unregistered Soliciting Entities*), que identifica entidades que alegam falsamente ter registro ou licença nos EUA.

---

## Referência da API

### Casos de uso

- **Due diligence no mercado de capitais:** consulte corretoras, consultores de investimento e gestores de fundos antes do onboarding institucional.
- **Proteção ao investidor:** identifique ofertas feitas por entidades não registradas que constam na lista PAUSE da SEC.
- **Triagem de executivos em M&A:** garanta que os dirigentes e diretores da empresa-alvo não tenham inabilitações ativas da SEC nem proibições de atuar com penny stocks.

---

## Testes no sandbox

| Consulta da pessoa | Endpoint | Resultado esperado |
| :--- | :--- | :--- |
| Documento ímpar `10000001` | `/v2/sec` | Registro da SEC encontrado (`foundInSEC: true`). |
| Documento par `10000002` | `/v2/sec` | Registro limpo (`foundInSEC: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/sec
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
