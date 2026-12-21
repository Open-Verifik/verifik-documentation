# Estados Unidos — Lista Consolidada de Selección (CSL)

> Consulta consolidada de las 11 listas de restricciones comerciales, embargos y control de exportaciones de los Departamentos de Comercio, Estado y Tesoro de los Estados Unidos.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/us-consolidated-screening-list/

### Endpoint

**GET** `https://api.verifik.co/v2/csl`

Consulta consolidada de las 11 listas de restricciones comerciales, embargos y control de exportaciones de los Departamentos de Comercio, Estado y Tesoro de los Estados Unidos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre completo o razón social de la entidad a consultar (ej. "Aeroflot Russian Airlines"). Obligatorio si no se incluye documentNumber. |
| `documentNumber` | `string` | Conditional | — | Identificador fiscal, registro mercantil o número de pasaporte de la contraparte. Obligatorio si no se incluye fullName. |

### Example Query

```json
{
  "fullName": "Aeroflot Russian Airlines"
}
```

### Sample Responses

#### 200 (Encontrado en Lista CSL)

```json
{
  "data": {
    "fullName": "AEROFLOT RUSSIAN AIRLINES",
    "firstName": "AEROFLOT RUSSIAN",
    "lastName": "AIRLINES",
    "arrayName": [
      "AEROFLOT",
      "RUSSIAN",
      "AIRLINES"
    ],
    "foundInCSL": true,
    "details": {
      "id": "csl-bis-denied-aeroflot",
      "name": "PJSC Aeroflot Russian Airlines",
      "schema": "Company",
      "aliases": [
        "Aeroflot"
      ],
      "countries": [
        "Russia"
      ],
      "addresses": [
        "Arbat Street 10, Moscow, Russia"
      ],
      "identifiers": [
        "OGRN 1027700092661"
      ],
      "sanctions": "Export Privileges Denied",
      "programs": [
        "BIS Denied Persons List (DPL)"
      ],
      "firstSeen": "2022-04-07",
      "lastSeen": "2026-10-30"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 18:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sin Restricciones / Registro Limpio)

```json
{
  "data": {
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInCSL": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 18:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Parámetros Faltantes)

```json
{
  "error": {
    "message": "Either fullName or documentNumber must be provided",
    "code": "MISSING_REQUIRED_PARAMETER"
  }
}
```

> **INFO: Tarifas y Facturación**
- **Consulta por nombre (`fullName` enviado):** Se cobra con `world_api_csl` (**$0.10 USD** tarifa estándar), incluso si también se envían parámetros de documento.
- **Consulta por documento (`documentType` + `documentNumber` sin `fullName`):** Verifik consulta primero el nombre oficial y luego valida la lista CSL — se cobra con `world_api_csl_document` (**$0.30 USD** tarifa estándar, registrado como `dynamic_query_premium` en el historial).
- **Indisponibilidad de la lista:** Si la lista oficial CSL no puede descargarse o procesarse, la API responde **HTTP 409 (`data_source_unavailable_try_again`)** con **costo $0** (sin descuento de créditos).

El endpoint de la **Lista Consolidada de Selección (Consolidated Screening List - CSL)** agrupa y unifica las listas oficiales de restricciones de exportación, transferencias y comercio internacional mantenidas por las principales agencias del Gobierno Federal de los Estados Unidos:
- **Departamento de Comercio (BIS):** Entity List, Denied Persons List (DPL), Unverified List (UVL) y Military End User (MEU) List.
- **Departamento de Estado (ISN & PM/DDTC):** Nonproliferation Sanctions, AECA Debarred / ITAR Debarred List.
- **Departamento del Tesoro (OFAC):** Sectoral Sanctions Identifications (SSI), Non-SDN Menu-Based Sanctions (NS-MBS), Non-SDN Chinese Military-Industrial Complex Companies (NS-CMIC), y Foreign Sanctions Evaders (FSE).

Permite a empresas de comercio exterior, logística, banca, tecnología y manufactura evaluar de forma inmediata si una persona física o jurídica está sujeta a **prohibiciones de exportación, embargos o denegación de privilegios comerciales con EE. UU.**

---

## Casos de Uso

- **Control de Exportaciones y Re-exportaciones:** Verificación obligatoria para compañías que comercializan productos o componentes regulados bajo la normativa EAR (*Export Administration Regulations*).
- **Validación de Cadena de Suministro (Supply Chain Compliance):** Evaluación de proveedores, fabricantes y distribuidores internacionales frente a listas negras de defensa y tecnología.
- **Cumplimiento Financiero y Financiamiento de Comercio Exterior:** Prevención de operaciones de crédito o comercio vinculadas a entidades de la lista de usuarios finales militares o empresas bloqueadas.

---

## Perfiles de Prueba Sandbox

Con el modo sandbox activo en `api.verifik.co`, puedes utilizar los siguientes perfiles de prueba:

| Nombre | Comportamiento en Sandbox |
| :--- | :--- |
| `"Aeroflot Russian Airlines"` | Retorna coincidencia en la lista de denegación comercial de EE. UU. (`foundInCSL: true`). |
| `"Mateo Verifik"` | Retorna sin restricciones de exportación ni comercio (`foundInCSL: false`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/csl
```

- Query params: `fullName`, `documentNumber`
