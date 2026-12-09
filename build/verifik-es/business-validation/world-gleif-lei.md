# Global — Identificador de Entidad Jurídica (GLEIF LEI)

> Consulta el registro global de Identificadores de Entidad Jurídica (LEI ISO 17442) para verificar entidades corporativas internacionales, estructura matriz y datos legales.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/world-gleif-lei/

### Endpoint

**GET** `https://api.verifik.co/v2/world/lei`

Consulta el registro global de Identificadores de Entidad Jurídica (LEI ISO 17442) para verificar entidades corporativas internacionales, estructura matriz y datos legales.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `lei` | `string` | Conditional | — | Código alfanumérico LEI de 20 caracteres según norma ISO 17442 (ej. 5493006MHB84DD0ZWV18). Requerido si no se envía companyName ni registrationNumber. |
| `companyName` | `string` | Conditional | — | Razón social o denominación legal de la entidad internacional (ej. ALPHABET INC.). |
| `registrationNumber` | `string` | Conditional | — | Número de registro mercantil oficial local de la entidad en su país de origen. |
| `countryCode` | `string` | No | — | Código de país ISO de 2 letras (ej. US, GB, DE) para filtrar y acotar búsquedas por nombre. |

### Example Query

```json
{
  "lei": "5493006MHB84DD0ZWV18"
}
```

### Sample Responses

#### 200 (Entidad LEI Encontrada)

```json
{
  "data": {
    "lei": "5493006MHB84DD0ZWV18",
    "businessName": "ALPHABET INC.",
    "status": "ACTIVE",
    "jurisdiction": "US-DE",
    "registrationNumber": "5786925",
    "legalAddress": {
      "addressLines": [
        "1600 Amphitheatre Parkway"
      ],
      "city": "Mountain View",
      "region": "US-CA",
      "country": "US",
      "postalCode": "94043"
    },
    "headquartersAddress": {
      "addressLines": [
        "1600 Amphitheatre Parkway"
      ],
      "city": "Mountain View",
      "region": "US-CA",
      "country": "US",
      "postalCode": "94043"
    },
    "registrationAuthority": {
      "id": "RA000602",
      "name": "Delaware Division of Corporations"
    }
  },
  "signature": {
    "dateTime": "2026-10-31 00:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Entidad No Encontrada)

```json
{
  "code": "NotFound",
  "message": "No entity found in the global LEI registry matching the specified criteria"
}
```

#### 409 (Faltan Parámetros)

```json
{
  "code": "MissingParameter",
  "message": "Either lei, companyName, or registrationNumber must be provided"
}
```

La API de **Identificador de Entidad Jurídica Global (LEI)** de Verifik permite consultar el directorio maestro internacional de entidades legales estandarizado bajo la norma **ISO 17442**, gestionado a través del registro mercantil oficial y la Fundación Global del Identificador de Entidad Jurídica (GLEIF).

El código LEI de 20 caracteres es el estándar dorado en los mercados financieros globales y la regulación bancaria para identificar de manera inequívoca a contrapartes corporativas, fondos de inversión, subsidiarias y entidades matrices controladoras a nivel mundial.

---

## Casos de Uso

- **Cumplimiento Regulatorio Financiero (MiFID II, EMIR, Dodd-Frank):** Validación del código LEI obligatorio en transacciones bursátiles y financieras internacionales.
- **Mapeo de Estructuras Corporativas y UBO:** Identificación de las relaciones de propiedad entre entidades matrices directas y últimas (*Ultimate Parent*).
- **Homologación de Proveedores Multinacionales:** Resolución de contrapartes internacionales con una clave unificada que trasciende los formatos locales de registro.

---

## Perfiles de Prueba Sandbox

| Parámetro | Valor | Entidad Esperada | Estatus |
| :--- | :--- | :--- | :--- |
| `lei` | `5493006MHB84DD0ZWV18` | ALPHABET INC. (Jurisdicción US-DE) | 200 OK (`status: "ACTIVE"`) |
| `lei` | `213800LBQA1Y9L22JB70` | BARCLAYS PLC (Jurisdicción GB) | 200 OK (`status: "ACTIVE"`) |
| `lei` | `00000000000000000000` | Código inexistente | 404 Not Found |

---

## Datos de Prueba (Sandbox Probes)

Utilice los siguientes parámetros de prueba en modo Sandbox para simular cada escenario de respuesta sin consumir créditos de producción:

| Escenario | Parámetros a Enviar | Estado HTTP y Resultado Esperado |
| :--- | :--- | :--- |
| **Entidad Activa (por LEI de 20 caracteres)** | `lei: "5493006MHB84DD0ZWV18"` | `200 OK` — `businessName: "ALPHABET INC."`, `status: "ACTIVE"`, `jurisdiction: "US-DE"`, `registrationNumber: "5786925"` |
| **Entidad Activa (por Nombre)** | `companyName: "ALPHABET INC."` | `200 OK` — `lei: "5493006MHB84DD0ZWV18"`, `businessName: "ALPHABET INC."` |
| **No Encontrado** | `lei: "00000000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **Parámetros Faltantes** | Omitir `lei`, `registrationNumber` y `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/world/lei
```

- Query params: `lei`, `companyName`, `registrationNumber`, `countryCode`
