# Lituania — Consulta de Personas Expuestas Políticamente (PEP)

> Consulta un número de identidad nacional o un nombre completo en los registros oficiales de personas expuestas políticamente de Lituania, conforme a la Recomendación 12 del GAFI y la normativa ALA nacional, con ventana de 5 años.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/lithuania-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/lt/politically-exposed-persons`

Una respuesta correcta devuelve country, jurisdiction, documentType, documentNumber, fullName, isPEP, isActivePep, isFormerPep, totalMatches, matchCount, categories, includeFormer, lookbackYears (5), matches, checkedSources, regulation y dateTime. Cada coincidencia incluye position, entity, category, categoryDescription, status (ACTIVE…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <sutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Número de identidad nacional. De 3 a 40 caracteres. Obligatorio si se omite fullName. Alias: id, dni, cedula. Ejemplo: LT-SEIMAS-84012. |
| `fullName` | `string` | Conditional | — | Nombre legal completo, de 3 a 160 caracteres. Obligatorio si se omite documentNumber. Alias: name. Ejemplo: GITANAS NAUSEDA. |
| `documentType` | `string` | No | `es` | Tipo de documento, de 2 a 20 caracteres. El valor predeterminado es ID y se devuelve en la respuesta. |
| `includeFormer` | `boolean` | No | `true` | Incluye a quienes cesaron en el cargo dentro de la ventana de 5 años. Predeterminado: true. Envíe false para conservar solo cargos ACTIVE. Si el único hallazgo es un ex-PEP, isPEP pasa a false y matches queda vacío. |

### Example Query

```json
{
  "documentType": "ID",
  "documentNumber": "LT-SEIMAS-84012",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (coincidencia PEP)

```json
{
  "data": {
    "country": "LT",
    "jurisdiction": "Lituania",
    "documentType": "ID",
    "documentNumber": "LT-SEIMAS-84012",
    "fullName": "GITANAS NAUSEDA",
    "isPEP": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "matchCount": 1,
    "categories": [
      "HEAD_OF_STATE_OR_GOVERNMENT"
    ],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [
      {
        "id": "sandbox-pep-lt-active",
        "fullName": "GITANAS NAUSEDA",
        "aliases": [],
        "country": "LT",
        "countries": [
          "LT"
        ],
        "documentNumber": "LT-SEIMAS-84012",
        "birthDate": null,
        "position": "PRESIDENT OF THE REPUBLIC OF LITHUANIA",
        "entity": "OFFICE OF THE PRESIDENT OF THE REPUBLIC OF LITHUANIA",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2019-07-12",
        "endDate": null,
        "lastSeen": "2026-11-27",
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": true,
        "score": 100,
        "matchType": "identifier",
        "dataset": "peps",
        "source": "Lietuvos Atvirų Duomenų Portalas (data.gov.lt) / Seimas Open Data / OpenSanctions PEP (LT)",
        "sourceUrl": "https://data.gov.lt"
      }
    ],
    "checkedSources": [
      "DATA_GOV_LT_PINREG",
      "SEIMAS_OPEN_DATA_LT",
      "OPENSANCTIONS_PEP_LT"
    ],
    "regulation": {
      "framework": "Law on the Prevention of Money Laundering and Terrorist Financing of the Republic of Lithuania",
      "lookbackYears": 5,
      "authority": "Chief Official Ethics Commission (VTEK) / Financial Crime Investigation Service (FNTT)"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (sin coincidencia)

```json
{
  "data": {
    "country": "LT",
    "jurisdiction": "Lituania",
    "documentType": "ID",
    "documentNumber": "55555555",
    "fullName": "JUAN CARLOS CIUDADANO NO PEP",
    "isPEP": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "matchCount": 0,
    "categories": [],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [],
    "checkedSources": [
      "DATA_GOV_LT_PINREG",
      "SEIMAS_OPEN_DATA_LT",
      "OPENSANCTIONS_PEP_LT"
    ],
    "regulation": {
      "framework": "Law on the Prevention of Money Laundering and Terrorist Financing of the Republic of Lithuania",
      "lookbackYears": 5,
      "authority": "Chief Official Ethics Commission (VTEK) / Financial Crime Investigation Service (FNTT)"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (no encontrado en sandbox)

```json
{
  "code": "NotFound",
  "message": "404:NotFound"
}
```

#### 409 (parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or fullName must be provided."
}
```

Consulta si una persona en **Lituania** figura como persona expuesta políticamente (PEP) a partir del **número de identidad nacional** (`documentNumber`) o del **nombre legal completo** (`fullName`). La consulta aplica la **Recomendación 12 del GAFI** y el marco antilavado nacional, con una **ventana de 5 años** para quienes cesaron en el cargo público.

- **Marco normativo:** Law on the Prevention of Money Laundering and Terrorist Financing of the Republic of Lithuania
- **Autoridad:** Chief Official Ethics Commission (VTEK) / Financial Crime Investigation Service (FNTT)
- **Fuente principal:** Lietuvos Atvirų Duomenų Portalas (data.gov.lt) / Seimas Open Data / OpenSanctions PEP (LT) (`https://data.gov.lt`)

- Alta de clientes y debida diligencia reforzada de PEP nacionales.
- Recribado periódico cuando un mandato empieza, cambia o termina.
- Búsqueda por nombre cuando el documento nacional aún no está en el expediente.

---

## Categorías PEP

Cada coincidencia se clasifica según el cargo en una de estas categorías:

| Categoría | Descripción |
| :--- | :--- |
| `HEAD_OF_STATE_OR_GOVERNMENT` | Jefe de Estado, jefe de Gobierno o autoridad del gabinete ejecutivo |
| `SENIOR_EXECUTIVE` | Alto funcionario del poder ejecutivo o ministro del gabinete |
| `LEGISLATIVE` | Integrante del parlamento nacional o de la asamblea legislativa |
| `JUDICIAL_OR_OVERSIGHT` | Alta autoridad judicial, constitucional o de fiscalización superior |
| `DIPLOMATIC_MILITARY_OR_CENTRAL_BANK` | Alto funcionario diplomático, militar o del banco central |
| `PUBLIC_OFFICIAL_PEP` | Persona expuesta políticamente según la Recomendación 12 del GAFI |

---

## Pruebas de sandbox

Con la cuenta en modo sandbox, estos valores son deterministas:

| Número de documento | Nombre completo | includeFormer | Resultado |
| :--- | :--- | :--- | :--- |
| `LT-SEIMAS-84012` | `GITANAS NAUSEDA` | `true` | PEP activa (`isPEP` true, categoría `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `GITANAS NAUSEDA` | `true` | PEP activa (el mismo fixture que el documento `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Ex-PEP (`isFormerPep` true) cuando `includeFormer` es true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Resultado limpio cuando `includeFormer` es false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | No PEP (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (solo sonda de sandbox) |

---

### Notas

- Envíe `documentNumber` o `fullName`. Los alias del documento son `id`, `dni` y `cedula`. El alias del nombre es `name`. Si no hay ninguno, la API responde 409 `MissingParameter` con el mensaje `Either documentNumber or fullName must be provided.`
- `includeFormer` es true de forma predeterminada. Los exfuncionarios dentro de la ventana de 5 años vuelven con `status` `FORMER_PEP`, `isFormerPep` true e `isPEP` true. `false` descarta esas filas y deja solo cargos activos.
- `documentType` toma el valor predeterminado `ID`. `jurisdiction` en la carga es la etiqueta del registro `Lituania`. `regulation.lookbackYears` es 5.
- Acierto activo en sandbox: documento `LT-SEIMAS-84012` o nombre `GITANAS NAUSEDA`, y también el documento `10000001`. Acierto de ex-PEP: documento `10000002` o un nombre que contenga `PEP FORMER`, `EX MINISTRO` o `FORMER MINISTER`. Limpio: documento `55555555` con nombre `JUAN CARLOS CIUDADANO NO PEP`. Un documento que contenga `99999404`, o un nombre que contenga `NOTFOUND`, responde 404 en sandbox. Una ausencia en vivo es HTTP 200 con `isPEP` false, no 404.
- Esta ruta consulta solo Lituania (`LT`). Para una búsqueda transfronteriza use [PEP global](/verifik-es/background-check/world-politically-exposed-persons).
- `checkedSources` enumera las claves de registro consultadas para esta jurisdicción. `regulation.framework` y `regulation.authority` identifican la base ALA que acompaña el resultado.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/lt/politically-exposed-persons
```

- Query params: `documentNumber`, `fullName`, `documentType`, `includeFormer`
