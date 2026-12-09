# Estados Unidos — Más Buscados DSS (Rewards for Justice)

> Verificación de fugitivos más buscados ante el Servicio de Seguridad Diplomática del Departamento de Estado de los Estados Unidos (DSS / Rewards for Justice).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/dss-most-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/dss-most-wanted`

Verificación de fugitivos más buscados ante el Servicio de Seguridad Diplomática del Departamento de Estado de los Estados Unidos (DSS / Rewards for Justice).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre completo de la persona a consultar. Requerido si no se envían datos de documento. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número de documento de identidad o pasaporte. Requerido si no se envía fullName. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ej. PAS, CC, DNI). Predeterminado: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Registro de Fugitivo Encontrado)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInDSS": true,
    "details": {
      "id": 10000001,
      "title": "MARIA ELENA LOPEZ GARCIA",
      "link": "https://rewardsforjustice.net/rewards/maria-elena-lopez-garcia",
      "slug": "maria-elena-lopez-garcia",
      "summary": "Wanted by DSS Rewards for Justice for transnational criminal violations."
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
    "foundInDSS": false,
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

El **Diplomatic Security Service (DSS)** es el brazo de seguridad y aplicación de la ley del **Departamento de Estado de los Estados Unidos**. Investiga delitos transnacionales que amenazan la seguridad diplomática, tales como falsificación de pasaportes y visados, tráfico ilícito de personas, contraespionaje y terrorismo internacional.

A través del programa oficial **Rewards for Justice (RFJ)**, el gobierno estadounidense ofrece recompensas monetarias sustanciales por información que conduzca a la captura de fugitivos de alto perfil a nivel mundial.

---

## Casos de Uso

- **Verificación de Identidad y Control Migratorio:** Identificación de personas sospechosas de adulteración de documentos de viaje o suplantación de identidad.
- **Debida Diligencia de Alto Perfil:** Comprobación de candidatos y contrapartes frente a listas de fugitivos con recompensas federales activas.
- **Cumplimiento y Gestión de Riesgo Reputacional:** Detección oportuna de sujetos requeridos por agencias de seguridad diplomática internacional.

---

## Perfiles de Prueba Sandbox

| Consulta de Sujeto | Endpoint | Resultado Esperado |
| :--- | :--- | :--- |
| Documento impar `10000001` | `/v2/dss-most-wanted` | Registro encontrado (`foundInDSS: true`). |
| Documento par `10000002` | `/v2/dss-most-wanted` | Registro limpio (`foundInDSS: false`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/dss-most-wanted
```

- Query params: `fullName`, `documentNumber`, `documentType`
