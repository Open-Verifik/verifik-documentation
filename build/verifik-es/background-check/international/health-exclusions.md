# Estados Unidos — Exclusiones de Salud (HHS OIG LEIE)

> Verificación de exclusiones de profesionales y proveedores de salud ante la Oficina del Inspector General de los Estados Unidos (HHS OIG LEIE).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/health-exclusions/

### Endpoint

**GET** `https://api.verifik.co/v2/health-exclusions`

Verificación de exclusiones de profesionales y proveedores de salud ante la Oficina del Inspector General de los Estados Unidos (HHS OIG LEIE).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre completo del profesional o razón social de la entidad médica. Requerido si no se envían datos de documento. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Identificador NPI (National Provider Identifier), tax ID o cédula. Requerido si no se envía fullName. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ej. NPI, EIN, PAS, CC). Predeterminado: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Exclusión Registrada)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInHealthExclusions": true,
    "details": {
      "id": "us-hhs-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "LOPEZ GARCIA, MARIA ELENA",
      "birthDate": "1980-05-15",
      "addresses": "123 Federal Way, Miami, FL 33101",
      "identifiers": "NPI:10000001",
      "sanctions": "1128(a)(1) - Conviction of program-related crimes",
      "firstSeen": "2016-07-20",
      "lastSeen": "2024-01-01"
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
    "foundInHealthExclusions": false,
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

La **Lista de Personas y Entidades Excluidas (LEIE)** es administrada por la **Oficina del Inspector General del Departamento de Salud y Servicios Humanos de los Estados Unidos (HHS OIG)** en virtud de las Secciones 1128 y 1156 de la Ley de Seguridad Social.

Los profesionales de la salud, clínicas, farmacias y entidades de facturación médica incluidas en la lista LEIE tienen prohibida su participación y cobro en programas federales de salud (Medicare, Medicaid y TRICARE). Contratar a personas o entidades inhabilitadas acarrea sanciones monetarias civiles automáticas (CMP).

---

## Casos de Uso

- **Acreditación de Profesionales de la Salud:** Monitoreo periódico y validación previa a la contratación de médicos, enfermeros y personal asistencial.
- **Debida Diligencia de Proveedores Médicos:** Comprobación de farmacéuticas, distribuidores de insumos y entidades de facturación antes de procesar reembolsos de salud.
- **Prevención de Sanciones Civiles Federales (CMP):** Blindaje contra multas millonarias por contratación de entidades excluidas de programas federales de salud.

---

## Perfiles de Prueba Sandbox

| Consulta de Sujeto | Endpoint | Resultado Esperado |
| :--- | :--- | :--- |
| Documento impar `10000001` | `/v2/health-exclusions` | Exclusión encontrada (`foundInHealthExclusions: true`). |
| Documento par `10000002` | `/v2/health-exclusions` | Registro limpio (`foundInHealthExclusions: false`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/health-exclusions
```

- Query params: `fullName`, `documentNumber`, `documentType`
