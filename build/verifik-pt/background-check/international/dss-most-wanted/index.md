# Mais procurados do Diplomatic Security Service (DSS)

> Consulte foragidos e suspeitos procurados por falsificação de passaporte, fraude de visto, contrainteligência e terrorismo, com recompensas ativas do programa Rewards for Justice.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/dss-most-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/dss-most-wanted`

Consulte foragidos e suspeitos procurados por falsificação de passaporte, fraude de visto, contrainteligência e terrorismo, com recompensas ativas do programa Rewards for Justice.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo ou apelido conhecido da pessoa a pesquisar. Obrigatório se os parâmetros do documento não forem informados. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número do documento. Obrigatório se fullName não for informado. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ex.: PAS, CC, DNI). Padrão: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Fugitive Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInDSS": true,
    "details": {
      "id": 10000001,
      "title": "MARIA ELENA LOPEZ GARCIA",
      "link": "https://rewardsforjustice.net/rewards/maria-elena-lopez-garcia",
      "slug": "maria-elena-lopez-garcia",
      "summary": "Wanted by DSS Rewards for Justice for transnational criminal violations."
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
    "foundInDSS": false,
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

O **Diplomatic Security Service (DSS)** é o braço policial e de segurança do **U.S. Department of State**. O DSS investiga crimes transnacionais que ameaçam a segurança diplomática, incluindo fraudes internacionais de passaporte e visto, contrabando de pessoas, contrainteligência e terrorismo internacional.

Por meio do programa **Rewards for Justice (RFJ)**, o Department of State oferece recompensas financeiras significativas por informações que levem à prisão ou condenação de foragidos internacionais de grande notoriedade.

---

## Referência da API

### Casos de uso

- **Verificação de identidade e triagem de viagens:** sinalize pessoas suspeitas de adulteração de passaporte, falsificação de visto ou uso de credenciais roubadas.
- **Verificação de antecedentes de alto risco:** identifique pessoas com recompensas federais ativas no programa Rewards for Justice.
- **Due diligence de imigração e onboarding:** consulte estrangeiros e candidatos a prestadores nos registros internacionais de segurança diplomática.

---

## Testes no sandbox

| Consulta da pessoa | Endpoint | Resultado esperado |
| :--- | :--- | :--- |
| Documento ímpar `10000001` | `/v2/dss-most-wanted` | Registro encontrado (`foundInDSS: true`). |
| Documento par `10000002` | `/v2/dss-most-wanted` | Registro limpo (`foundInDSS: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/dss-most-wanted
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
