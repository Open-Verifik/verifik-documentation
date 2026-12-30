# Panamá — Pessoas politicamente expostas (PEP / Ley 23 de 2015 e SBP 10-2015)

> Consulte cidadãos panamenhos (Cédula / CCPA) e nomes completos nos registros oficiais de PEP conforme a Ley N° 23 de 2015 e o Acuerdo SBP N° 10-2015, além dos registros de deputados da Assembleia Nacional e altos funcionários do Executivo, com retrospectiva de 2 anos após o mandato.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/panama-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/politically-exposed-persons`

Consulte cidadãos panamenhos (Cédula / CCPA) e nomes completos nos registros oficiais de PEP conforme a Ley N° 23 de 2015 e o Acuerdo SBP N° 10-2015, além dos registros de deputados da Assembleia Nacional e altos funcionários do Executivo, com retrospectiva de 2 anos após o mandato.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | Cédula panamenha (ex.: 8-204-1062 ou 8-0204-01062). Obrigatória se fullName for omitido. |
| `documentNumber` | `string` | Conditional | — | Alias de cedula. Example: `8-204-1062`. |
| `documentType` | `string` | No | — | Tipo de documento: CEDULA (padrão) ou CCPA. |
| `fullName` | `string` | Conditional | — | Nome legal completo da pessoa a ser consultada. Obrigatório se a cédula for omitida. |
| `includeFormer` | `boolean` | No | `s` | Inclui ex-PEPs (*ex-PEP*) dentro da janela legal de 2 anos após o mandato. O padrão é true. |

### Example Query

```json
{
  "documentNumber": "8-204-1062",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-204-1062",
    "fullName": "LAURENTINO CORTIZO COHEN",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA"
    ],
    "matches": [
      {
        "fullName": "LAURENTINO CORTIZO COHEN",
        "documentNumber": "8-204-1062",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE PANAMÁ",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Panamá / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Non-PEP)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-712-901",
    "fullName": "MARIA DEL CARMEN RIOS",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing cedula (documentNumber) or fullName."
}
```

Consulte cidadãos panamenhos por **Cédula (`documentNumber` ou `cedula`)** ou **nome legal completo (`fullName`)** nos registros oficiais consolidados de pessoas politicamente expostas (PEP), para conformidade com a prevenção à lavagem de dinheiro (AML/CFT), conforme:

- **Ley N° 23 de 2015** (*Que adopta medidas para prevenir el blanqueo de capitales, el financiamiento del terrorismo y el financiamiento de la proliferación de armas de destrucción masiva*)
- **Acuerdo SBP N° 10-2015** (Superintendencia de Bancos de Panamá - Prevención de Blanqueo de Capitales)
- **Janela retrospectiva obrigatória de 2 anos após o mandato** (*período de carencia* após o término das funções públicas).

---

## Referência da API

### Observações

- Ferramenta de conformidade obrigatória para entidades financeiras, advogados, contadores, incorporadoras imobiliárias e empresas não financeiras designadas (*APNFD*) reguladas pelas leis AML do Panamá.
- Quando `includeFormer=true`, pessoas que deixaram o cargo nos últimos 2 anos são retornadas com `isFormerPep: true` e `isPep: true`.
- No modo sandbox, as cédulas de teste incluem `8-204-1062` (funcionário do Executivo), `8-161-172` (deputado da Assembleia Nacional) e `8-712-901` (sem registros / não PEP).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pa/politically-exposed-persons
```

- Parâmetros de consulta: `cedula`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
