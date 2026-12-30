# Base de dados ICIJ Offshore Leaks

> Consulte beneficiários finais, empresas de fachada offshore secretas, diretores e trusts nos Panama Papers, Pandora Papers e Paradise Papers.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/icij-offshore-leaks/

### Endpoint

**GET** `https://api.verifik.co/v2/offshore-leaks`

Consulte beneficiários finais, empresas de fachada offshore secretas, diretores e trusts nos Panama Papers, Pandora Papers e Paradise Papers.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome da pessoa (dirigente, acionista, beneficiário) ou da entidade jurídica offshore (ex.: MOSSACK FONSECA). |
| `documentNumber` | `string` | Conditional | — | Número de identificação fiscal ou registro nacional. |
| `documentType` | `string` | No | — | Tipo de documento (ex.: NIT, CC, PAS). |

### Example Query

```json
{
  "fullName": "MOSSACK FONSECA"
}
```

### Sample Responses

#### 200 (Offshore Links Detected)

```json
{
  "data": {
    "fullName": "MOSSACK FONSECA & CO.",
    "foundInOffshoreLeaks": true,
    "totalMatches": 1,
    "details": [
      {
        "entityName": "MOSSACK FONSECA & CO. (BVI) LTD.",
        "sourceLeak": "Panama Papers",
        "role": "Intermediary / Corporate Service Provider",
        "jurisdiction": "British Virgin Islands",
        "linkedTo": "Over 14,000 offshore entities registered in Tortola and Panama",
        "serviceProvider": "Mossack Fonseca",
        "status": "Active / Historical records",
        "nodeId": "10000001"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Offshore Records)

```json
{
  "data": {
    "fullName": "BOGOTA LOGISTICS S.A.S.",
    "foundInOffshoreLeaks": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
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

Identificar os **beneficiários finais (UBO)** e estruturas societárias opacas ocultas em jurisdições offshore é uma exigência regulatória das 5ª e 6ª Diretivas AML da UE, do Corporate Transparency Act (FinCEN) e dos padrões internacionais de transparência fiscal (FATCA / CRS).

A **Offshore Leaks Database do International Consortium of Investigative Journalists (ICIJ)** indexa mais de **800.000 empresas, fundações, trusts e intermediários offshore** revelados em grandes investigações jornalísticas:

- **Panama Papers** (Mossack Fonseca)
- **Pandora Papers** (14 prestadores de serviços corporativos offshore)
- **Paradise Papers** (Appleby e Asiaciti Trust)
- **Offshore Leaks e Bahamas Leaks**
- **FinCEN Files**

---

## Referência da API

### Casos de uso

- **Descoberta de beneficiários finais (UBO):** rastreie as camadas societárias até os verdadeiros beneficiários por trás de ações ao portador e diretores nominais.
- **Exposição a paraísos fiscais e empresas de fachada:** descubra contas e ativos offshore não declarados nas Ilhas Virgens Britânicas (BVI), Panamá, Bahamas, Samoa e Chipre.
- **Due diligence reforçada (EDD):** identifique figuras políticas, executivos e contrapartes comerciais ligados a investigações de elisão fiscal.

---

## Testes no sandbox

| Consulta da pessoa | Resultado esperado |
| :--- | :--- |
| `MOSSACK FONSECA` | Registro de intermediário offshore encontrado (`foundInOffshoreLeaks: true`, Panama Papers). |
| `BOGOTA LOGISTICS` | Registro limpo (`foundInOffshoreLeaks: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/offshore-leaks
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
