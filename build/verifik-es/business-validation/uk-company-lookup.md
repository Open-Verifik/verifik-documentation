# Reino Unido — Consulta de Empresas (Companies House)

> Consulta el registro mercantil oficial del Reino Unido por número de empresa (CRN) o razón social para validar estatus corporativo, LEI, domicilio legal y avisos públicos.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/uk-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/gb/company`

Consulta el registro mercantil oficial del Reino Unido por número de empresa (CRN) o razón social para validar estatus corporativo, LEI, domicilio legal y avisos públicos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `companyNumber` | `string` | Conditional | — | Número oficial de registro de la empresa (CRN de 8 caracteres, ej. 00048839). Requerido si no se envía companyName. |
| `companyName` | `string` | Conditional | — | Razón social de la empresa en el Reino Unido (ej. BARCLAYS PLC). Requerido si no se envía companyNumber. |

### Example Query

```json
{
  "companyNumber": "00048839"
}
```

### Sample Responses

#### 200 (Empresa Encontrada)

```json
{
  "data": {
    "companyNumber": "00048839",
    "businessName": "BARCLAYS PLC",
    "lei": "213800LBQA1Y9L22JB70",
    "status": "ACTIVE",
    "creationDate": "1896-07-20T00:00:00Z",
    "jurisdiction": "GB",
    "legalAddress": {
      "addressLine1": "1 Churchill Place",
      "city": "London",
      "postalCode": "E14 5HP",
      "country": "GB"
    },
    "previousNames": [],
    "publicNotices": [
      {
        "title": "Annual Accounts & Confirmation Statement",
        "date": "2026-03-15"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-31 00:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Empresa No Encontrada)

```json
{
  "code": "NotFound",
  "message": "No company record found matching the specified criteria in the official registry"
}
```

#### 409 (Faltan Parámetros)

```json
{
  "code": "MissingParameter",
  "message": "Either companyNumber or companyName must be provided"
}
```

La API de **Consulta de Empresas del Reino Unido** de Verifik permite acceder a la información legal y corporativa de entidades comerciales registradas en Inglaterra, Gales, Escocia e Irlanda del Norte a través del registro mercantil oficial.

Permite consultar por el Número de Registro de Empresa (CRN de 8 caracteres) o por la razón social, entregando detalles sobre el estatus operacional, fecha de constitución, identificador de entidad jurídica (LEI), domicilio legal registrado y avisos públicos oficiales.

---

## Casos de Uso

- **Debida Diligencia KYB en el Reino Unido:** Verificación exhaustiva de personas jurídicas británicas antes de establecer relaciones contractuales o financieras.
- **Prevención de Fraude Corporativo:** Validación de números de registro activos y detección de empresas disueltas, en liquidación o inactivas.
- **Trazabilidad Global:** Asociación directa entre el registro mercantil británico y el Identificador de Entidad Jurídica (LEI) internacional.

---

## Perfiles de Prueba Sandbox

| Parámetro | Valor | Entidad Esperada | Estatus |
| :--- | :--- | :--- | :--- |
| `companyNumber` | `00048839` | BARCLAYS PLC | 200 OK (`status: "ACTIVE"`) |
| `companyNumber` | `99999999` | Registro inexistente | 404 Not Found |

---

## Datos de Prueba (Sandbox Probes)

Utilice los siguientes parámetros de prueba en modo Sandbox para simular cada escenario de respuesta sin consumir créditos de producción:

| Escenario | Parámetros a Enviar | Estado HTTP y Resultado Esperado |
| :--- | :--- | :--- |
| **Empresa del Reino Unido Activa (por Número)** | `companyNumber: "00048839"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `lei: "213800LBQA1Y9L22JB70"`, `status: "ACTIVE"`, dirección en Londres y avisos oficiales |
| **Empresa del Reino Unido Activa (por Nombre)** | `companyName: "BARCLAYS PLC"` | `200 OK` — `businessName: "BARCLAYS PLC"`, `companyNumber: "00048839"` |
| **No Encontrado** | `companyNumber: "99999999"` | `404 Not Found` — `code: "NotFound"` |
| **Parámetros Faltantes** | Omitir `companyNumber` y `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/gb/company
```

- Query params: `companyNumber`, `companyName`
