# Argentina — Pessoas politicamente expostas (PEP / UIF Res. 35/2023)

> Consulte cidadãos argentinos (DNI, CUIT, CUIL) e nomes completos nos registros oficiais de PEP conforme a Resolução UIF 35/2023, o Decreto 823/2021 e a Administração Pública Nacional, com retrospectiva de 2 anos após o mandato.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/argentina-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/politically-exposed-persons`

Consulte cidadãos argentinos (DNI, CUIT, CUIL) e nomes completos nos registros oficiais de PEP conforme a Resolução UIF 35/2023, o Decreto 823/2021 e a Administração Pública Nacional, com retrospectiva de 2 anos após o mandato.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI, CUIT ou CUIL argentino (ex.: 12063372 ou 22195694). Obrigatório se fullName for omitido. |
| `dni` | `string` | Conditional | — | Alias de documentNumber. |
| `documentType` | `string` | No | — | Tipo de documento: DNI (padrão), CUIT ou CUIL. |
| `fullName` | `string` | Conditional | — | Nome legal completo da pessoa a ser consultada. Obrigatório se o número do documento for omitido. |
| `includeFormer` | `boolean` | No | `s` | Inclui ex-PEPs (*ex-PEP*) dentro da janela retrospectiva legal de 2 anos. O padrão é true. |

### Example Query

```json
{
  "documentNumber": "12063372",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12063372",
    "fullName": "JAVIER GERARDO MILEI",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "JAVIER GERARDO MILEI",
        "documentNumber": "12063372",
        "entity": "PRESIDENCIA DE LA NACIÓN ARGENTINA",
        "position": "PRESIDENTE DE LA NACIÓN",
        "category": "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de la República Argentina / Presidencia"
      }
    ],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
    "documentType": "DNI",
    "documentNumber": "35123456",
    "fullName": "MARTIN FEDERICO SANCHEZ",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
  "message": "missing documentNumber (DNI/CUIT) or fullName."
}
```

Consulte cidadãos argentinos por **DNI, CUIT ou CUIL (`documentNumber`)** ou **nome legal completo (`fullName`)** nos registros oficiais consolidados de pessoas politicamente expostas (PEP), para prevenção à lavagem de dinheiro e ao financiamento do terrorismo (AML/CFT), conforme:

- **Resolución UIF N° 35/2023** (*Nómina de Personas Expuestas Políticamente de la Unidad de Información Financiera*)
- **Decreto N° 823/2021** (Régimen de Integridad y Transparencia de la Administración Pública Nacional)
- **Janela retrospectiva obrigatória de 2 anos após o mandato** (*período de carencia* após o término das funções públicas).

---

## Referência da API

### Notas

- Triagem regulatória para instituições financeiras, fintechs, casas de câmbio, seguradoras e entidades supervisionadas pela UIF Argentina.
- Quando `includeFormer=true`, ex-agentes públicos dentro da janela retrospectiva legal de 2 anos são retornados com `isFormerPep: true` e `isPep: true`.
- No modo sandbox, os DNIs de teste incluem `12063372` (presidente da Argentina), `22195694` (ministro da Economia) e `35123456` (sem registros / não PEP).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ar/politically-exposed-persons
```

- Parâmetros de consulta: `documentNumber`, `dni`, `documentType`, `fullName`, `includeFormer`
