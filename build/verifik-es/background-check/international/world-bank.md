# Banco Mundial — Empresas e Individuos Inhabilitados

> Verificación de empresas y personas sancionadas e inhabilitadas para participar en contratos financiados por el Banco Mundial por prácticas corruptas o fraudulentas.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/world-bank/

### Endpoint

**GET** `https://api.verifik.co/v2/world-bank`

Verificación de empresas y personas sancionadas e inhabilitadas para participar en contratos financiados por el Banco Mundial por prácticas corruptas o fraudulentas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre completo o razón social de la empresa a consultar. Requerido si no se envían datos de documento. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número de identificación tributaria o cédula. Requerido si no se envía fullName. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ej. NIT, EIN, CC, PAS). Predeterminado: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Inhabilitación Registrada)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInWorldBank": true,
    "details": {
      "supplierId": 999999,
      "name": "MARIA ELENA LOPEZ GARCIA",
      "type": "F",
      "country": "United States",
      "address": "1818 H Street NW, Washington, DC 20433",
      "debarFromDate": "2022-01-01",
      "debarToDate": "2027-01-01",
      "debarReason": "Fraudulent Practices",
      "ineligibilityStatus": "Debarred"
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
    "foundInWorldBank": false,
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

La **Lista de Empresas e Individuos No Elegibles del Banco Mundial** contiene personas naturales y jurídicas que han sido sancionadas e inhabilitadas para licitar o adjudicarse contratos financiados por el Grupo Banco Mundial. Las inhabilitaciones responden a prácticas corruptas, fraudulentas, colusorias, coercitivas u obstructivas.

En virtud del **Acuerdo de Reconocimiento Mutuo de Decisiones de Inhabilitación de 2010 (Acuerdo Multilateral de Inhabilitación Cruzada)**, las sanciones superiores a un año son ejecutadas de manera recíproca por los principales bancos multilaterales (BID, Banco Asiático de Desarrollo, BERD y Banco Africano de Desarrollo).

---

## Casos de Uso

- **Licitaciones y Contratación Pública Internacional:** Comprobación de firmas de ingeniería, consultores y contratistas antes de adjudicar licitaciones públicas.
- **Cumplimiento en Financiación Multilateral:** Verificación obligatoria de cadenas de subcontratación en programas de desarrollo con fondos internacionales.
- **Debida Diligencia Empresarial (KYB):** Prevención de riesgos legales y contractuales al formar consorcios para megaobras de infraestructura.

---

## Perfiles de Prueba Sandbox

| Consulta de Sujeto | Endpoint | Resultado Esperado |
| :--- | :--- | :--- |
| Documento impar `10000001` | `/v2/world-bank` | Inhabilitación encontrada (`foundInWorldBank: true`). |
| Documento par `10000002` | `/v2/world-bank` | Registro limpio (`foundInWorldBank: false`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/world-bank
```

- Query params: `fullName`, `documentNumber`, `documentType`
