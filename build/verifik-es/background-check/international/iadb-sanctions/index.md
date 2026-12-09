# BID — Sanciones del Banco Interamericano de Desarrollo

> Verificación de empresas y personas sancionadas por el Banco Interamericano de Desarrollo (BID) por prácticas fraudulentas, corruptas o restrictivas.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/iadb-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/iadb-sanctions`

Verificación de empresas y personas sancionadas por el Banco Interamericano de Desarrollo (BID) por prácticas fraudulentas, corruptas o restrictivas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre completo o razón social de la entidad a verificar. Requerido si no se envían datos de documento. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número de documento tributario o cédula. Requerido si no se envía fullName. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ej. NIT, EIN, CC, PAS). Predeterminado: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanción BID Encontrada)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInIADB": true,
    "details": {
      "id": "NK-IADB-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "IADB SANCTIONED ALIAS",
      "countries": "us",
      "sanctions": "Sanctioned for Prohibited Practices - Fraud",
      "programs": "IDB-SANCTIONS",
      "firstSeen": "2022-06-01T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sin Registros / Limpio)

```json
{
  "data": {
    "fullName": "JUAN PEREZ",
    "firstName": "JUAN",
    "lastName": "PEREZ",
    "foundInIADB": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Faltan Parámetros)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

La **Lista de Sanciones del Banco Interamericano de Desarrollo (BID / IADB)** contiene personas jurídicas y naturales sancionadas por el Comité de Sanciones del Grupo BID tras investigaciones realizadas por la Oficina de Integridad Institucional (OII) por incurrir en prácticas prohibidas (fraude, corrupción, colusión o coerción).

Las inhabilitaciones del Grupo BID son vinculantes y aplicables recíprocamente en las operaciones de financiamiento de los principales bancos multilaterales conforme al Acuerdo de Inhabilitación Cruzada.

---

## Casos de Uso

- **Debida Diligencia en Proyectos de Infraestructura en América Latina:** Verificación preventiva de oferentes y consorcios en proyectos de desarrollo financiados por el BID.
- **Cumplimiento en Inhabilitación Cruzada:** Mitigación de riesgos de rescisión de contratos por sanciones activas de la banca multilateral.
- **Programas de Integridad y Cumplimiento Corporativo:** Trazabilidad automatizada de proveedores para mitigar exposición a fraudes contractuales.

---

## Perfiles de Prueba Sandbox

| Consulta de Sujeto | Endpoint | Resultado Esperado |
| :--- | :--- | :--- |
| Documento impar `10000001` | `/v2/iadb-sanctions` | Sanción registrada (`foundInIADB: true`). |
| Documento par `10000002` | `/v2/iadb-sanctions` | Registro limpio (`foundInIADB: false`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/iadb-sanctions
```

- Query params: `fullName`, `documentNumber`, `documentType`
