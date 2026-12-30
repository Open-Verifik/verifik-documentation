# Chile — Pessoas politicamente expostas (PEP / Ley 19.913 e UAF)

> Consulte cidadãos chilenos (RUT) e nomes completos nos registros oficiais de PEP conforme a Ley N° 19.913, a Circular UAF N° 49/2012 e os registros de altos funcionários públicos, com retrospectiva de 2 anos após o mandato.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/chile-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/politically-exposed-persons`

Consulte cidadãos chilenos (RUT) e nomes completos nos registros oficiais de PEP conforme a Ley N° 19.913, a Circular UAF N° 49/2012 e os registros de altos funcionários públicos, com retrospectiva de 2 anos após o mandato.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | Número de RUT chileno (ex.: 16152235-6 ou 7012456-8). Obrigatório se fullName for omitido. |
| `documentNumber` | `string` | Conditional | — | Alias de rut. Example: `16152235-6`. |
| `documentType` | `string` | No | — | Tipo de documento: RUT (padrão). |
| `fullName` | `string` | Conditional | — | Nome legal completo da pessoa a ser consultada. Obrigatório se o RUT for omitido. |
| `includeFormer` | `boolean` | No | `s` | Inclui ex-PEPs (*ex-PEP*) dentro da janela retrospectiva legal de 2 anos. O padrão é true. |

### Example Query

```json
{
  "documentNumber": "16152235-6",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "RUT",
    "documentNumber": "16152235-6",
    "fullName": "GABRIEL BORIC FONT",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "GABRIEL BORIC FONT",
        "documentNumber": "16152235-6",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE CHILE",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Chile / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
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
    "documentType": "RUT",
    "documentNumber": "18945612-3",
    "fullName": "CAMILA ANDREA SILVA SOTO",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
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
  "message": "missing rut (documentNumber) or fullName."
}
```

Consulte cidadãos chilenos por **RUT (`documentNumber` ou `rut`)** ou **nome legal completo (`fullName`)** nos registros oficiais consolidados de pessoas politicamente expostas (PEP), para prevenção à lavagem de dinheiro e ao financiamento do terrorismo (AML/CFT), conforme:

- **Ley N° 19.913** (*Crea la Unidad de Análisis Financiero y modifica diversas disposiciones en materia de lavado y blanqueo de activos*)
- **Circular UAF N° 49/2012** (Instrucciones sobre Personas Expuestas Políticamente)
- **Janela retrospectiva obrigatória de 2 anos após o mandato** (*período de carencia* após deixar o cargo público).

---

## Referência da API

### Notas

- Triagem regulatória para instituições financeiras, fintechs, corretoras de valores e entidades obrigadas a reportar reguladas pela UAF Chile.
- Quando `includeFormer=true`, ex-agentes públicos que deixaram o cargo nos últimos 2 anos são retornados com `isFormerPep: true` e `isPep: true`.
- No modo sandbox, os RUTs de teste incluem `16152235-6` (presidente), `7012456-8` (ministro da Fazenda) e `18945612-3` (sem registros / não PEP).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/politically-exposed-persons
```

- Parâmetros de consulta: `rut`, `documentNumber`, `documentType`, `fullName`, `includeFormer`
