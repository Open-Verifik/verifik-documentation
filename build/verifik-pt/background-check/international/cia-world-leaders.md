# CIA World Leaders — Chefes de Estado e membros de gabinete

> Consulte chefes de Estado, ministros e dirigentes de bancos centrais estrangeiros de todo o mundo no diretório oficial Chiefs of State, para conformidade relativa a pessoas politicamente expostas (PEP).
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/cia-world-leaders/

### Endpoint

**GET** `https://api.verifik.co/v2/cia-world-leaders`

Consulte chefes de Estado, ministros e dirigentes de bancos centrais estrangeiros de todo o mundo no diretório oficial Chiefs of State, para conformidade relativa a pessoas politicamente expostas (PEP).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo da pessoa a pesquisar (ex.: GUSTAVO PETRO). |
| `documentNumber` | `string` | Conditional | — | Número do documento. Quando informado com documentType, a Verifik obtém o nome do cidadão antes da consulta. |
| `documentType` | `string` | No | — | Tipo de documento (ex.: CC, PAS). |
| `country` | `string` | No | — | Filtre por nome do país ou código ISO-2 (ex.: Colombia, CO). |

### Example Query

```json
{
  "fullName": "GUSTAVO PETRO",
  "country": "Colombia"
}
```

### Sample Responses

#### 200 (PEP Detected)

```json
{
  "data": {
    "fullName": "GUSTAVO FRANCISCO PETRO URREGO",
    "firstName": "GUSTAVO FRANCISCO",
    "lastName": "PETRO URREGO",
    "foundInWorldLeaders": true,
    "totalMatches": 1,
    "details": [
      {
        "name": "Gustavo PETRO Urrego",
        "country": "Colombia",
        "title": "President",
        "department": "Office of the President",
        "updatedAt": "2026-08-15"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Not Found / Clean)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInWorldLeaders": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:35:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

De acordo com a **Recomendação 12 do FATF**, instituições financeiras, fintechs e entidades reguladas devem identificar **pessoas politicamente expostas (PEPs)** estrangeiras, seus familiares próximos e pessoas de seu relacionamento próximo.

O diretório **Chiefs of State and Cabinet Members of Foreign Governments da Central Intelligence Agency (CIA)** oferece informações globais de referência sobre as altas lideranças governamentais de mais de 190 países, indexando chefes de Estado, primeiros-ministros, ministros, presidentes de bancos centrais e líderes diplomáticos.

---

## Referência da API

### Casos de uso

- **Triagem de PEPs estrangeiros:** identifique autoridades governamentais de alto risco no onboarding de clientes para aplicar medidas de due diligence reforçada (EDD).
- **Operações bancárias internacionais e gestão de patrimônio:** detecte gestores de fundos soberanos, ministros da Fazenda e dirigentes de bancos centrais em transações internacionais.
- **Conformidade anticorrupção (FCPA e UK Bribery Act):** reduza riscos ao interagir com empresas estatais (SOEs) e autoridades de governos estrangeiros.

---

## Testes no sandbox

| Valor da consulta | País | Resultado esperado |
| :--- | :--- | :--- |
| `GUSTAVO PETRO` | `Colombia` | Correspondência com PEP estrangeira (`foundInWorldLeaders: true`, cargo: "President"). |
| `JOHN DOE` | Qualquer | Registro limpo (`foundInWorldLeaders: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cia-world-leaders
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`, `country`
