# Chile — Consulta de Personas Expuestas Políticamente (PEP / Ley 19.913 y UAF)

> Consulta de Personas Expuestas Políticamente (PEP) en Chile conforme a la Ley N° 19.913, Circular UAF N° 49/2012 y registros de altos funcionarios públicos con período de carencia de 2 años por RUT o nombre completo.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/chile-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/politically-exposed-persons`

Consulta de Personas Expuestas Políticamente (PEP) en Chile conforme a la Ley N° 19.913, Circular UAF N° 49/2012 y registros de altos funcionarios públicos con período de carencia de 2 años por RUT o nombre completo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | RUT chileno (ej. 16152235-6 o 7012456-8). Obligatorio si se omite fullName. |
| `documentNumber` | `string` | Conditional | — | Sinónimo de rut. Example: `16152235-6`. |
| `documentType` | `string` | No | — | Tipo de documento: RUT (predeterminado). |
| `fullName` | `string` | Conditional | — | Nombre completo de la persona a consultar. Obligatorio si se omite el RUT. |
| `includeFormer` | `boolean` | No | `true` | Incluye ex-funcionarios dentro de la ventana de 2 años tras cesar en el cargo. Predeterminado: true. |
| `force` | `boolean` | No | — | Omite el caché reciente y fuerza una consulta en tiempo real. |

### Example Query

```json
{
  "documentNumber": "16152235-6",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (Coincidencia PEP)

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

#### 200 (Sin Coincidencias / No PEP)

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

#### 409 (Faltan Parámetros)

```json
{
  "code": "MissingParameter",
  "message": "Falta rut (documentNumber) o fullName."
}
```

Permite consultar y verificar si un ciudadano o residente chileno ostenta la condición de **Persona Expuesta Políticamente (PEP)** por **RUT (`documentNumber` o `rut`)** o por **Nombre Completo (`fullName`)** conforme al marco legal chileno de prevención del lavado de activos y financiamiento del terrorismo:

- **Ley N° 19.913** (*Crea la Unidad de Análisis Financiero y regula el sistema antilavado de activos*)
- **Circular UAF N° 49/2012** (Instrucciones para la debida diligencia de Personas Expuestas Políticamente)
- Período legal de carencia de **2 años posteriores a la dejación del cargo público** (*ex-PEP*).

---

## Referencia de API

### Notas

- Herramienta de cumplimiento para bancos, corredoras de bolsa, fintechs y sujetos obligados ante la UAF Chile.
- Si `includeFormer=true`, los ex-funcionarios dentro de la ventana de 2 años se retornan con `isFormerPep: true` e `isPep: true`.
- En modo Sandbox, los identificadores de prueba incluyen `16152235-6` (Poder Ejecutivo), `7012456-8` (Ministro de Hacienda) y `18945612-3` (Sin registros PEP).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/politically-exposed-persons
```

- Query params: `rut`, `documentNumber`, `documentType`, `fullName`, `includeFormer`, `force`
