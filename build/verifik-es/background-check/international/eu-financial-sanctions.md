# Unión Europea — Sanciones Financieras Consolidadas (FSF)

> Verificación de sanciones financieras consolidadas de la Unión Europea (Base de datos FSF) gestionadas por el SEAE (EEAS) y la Comisión Europea (DG FISMA).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/eu-financial-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-financial-sanctions`

Verificación de sanciones financieras consolidadas de la Unión Europea (Base de datos FSF) gestionadas por el SEAE (EEAS) y la Comisión Europea (DG FISMA).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre completo de la persona o razón social de la entidad. Requerido si no se envían datos de documento. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número de documento de identidad o registro tributario. Requerido si no se envía fullName. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ej. PAS, CC, DNI, NIT). Predeterminado: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanción Financiera Encontrada)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUFinancialSanctions": true,
    "details": {
      "id": "NK-EU-FSF-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "EU SANCTIONS ALIAS",
      "birthDate": "1980-05-12",
      "countries": "eu",
      "addresses": "Rue de la Loi 175, 1048 Brussels, Belgium",
      "identifiers": "FSF-12345",
      "programs": "EU-GLOBAL",
      "sanctions": "Council Regulation (EU) 2020/1998",
      "firstSeen": "2020-12-07T00:00:00",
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
    "foundInEUFinancialSanctions": false,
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

La **Base de Datos de Sanciones Financieras Consolidadas de la Unión Europea (EU FSF)** es el registro oficial administrado por el **Servicio Europeo de Acción Exterior (SEAE / EEAS)** y la Dirección General de Estabilidad Financiera, Servicios Financieros y Unión de los Mercados de Capitales (**DG FISMA**).

Contiene a todas las personas físicas, jurídicas, entidades y organismos sujetos a medidas restrictivas de la UE, incluyendo congelación de activos y prohibición expresa de facilitar recursos económicos o financieros.

---

## Casos de Uso

- **Debida Diligencia Obligatoria en la UE:** Cumplimiento de mandatos sancionatorios vinculantes en el sistema financiero europeo.
- **Control de Exportaciones y Comercio Exterior:** Verificación preventiva de compradores, consignatarios e intermediarios en cadenas de suministro internacionales.
- **Identificación de Beneficiarios Finales (UBO):** Detección de accionistas mayoritarios o administradores sujetos a regímenes sancionatorios de la Unión Europea.

---

## Perfiles de Prueba Sandbox

| Consulta de Sujeto | Endpoint | Resultado Esperado |
| :--- | :--- | :--- |
| Documento impar `10000001` | `/v2/eu-financial-sanctions` | Sanción registrada (`foundInEUFinancialSanctions: true`). |
| Documento par `10000002` | `/v2/eu-financial-sanctions` | Registro limpio (`foundInEUFinancialSanctions: false`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/eu-financial-sanctions
```

- Query params: `fullName`, `documentNumber`, `documentType`
