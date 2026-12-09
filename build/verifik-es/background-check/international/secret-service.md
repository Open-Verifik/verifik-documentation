# Estados Unidos — Servicio Secreto Más Buscados

> Verificación de fugitivos más buscados ante el Servicio Secreto de los Estados Unidos (USSS) por grandes fraudes financieros, ciberdelitos y falsificación de activos.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/secret-service/

### Endpoint

**GET** `https://api.verifik.co/v2/secret-service`

Verificación de fugitivos más buscados ante el Servicio Secreto de los Estados Unidos (USSS) por grandes fraudes financieros, ciberdelitos y falsificación de activos.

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

#### 200 (Registro Encontrado)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSecretService": true,
    "details": {
      "name": "MARIA ELENA LOPEZ GARCIA",
      "reward": "$1,000,000",
      "image": "https://www.secretservice.gov/sites/default/files/styles/wanted/sample.jpg",
      "link": "https://www.secretservice.gov/investigations/mostwanted/maria-elena-lopez-garcia"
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
    "foundInSecretService": false,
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

El **Servicio Secreto de los Estados Unidos (USSS)**, agencia federal dependiente del **Departamento de Seguridad Nacional (DHS)**, investiga delitos financieros transnacionales de gran escala, delincuencia organizada cibernética, fraudes a procesadores de pago, ataques de ransomware y falsificación de activos monetarios.

El registro de fugitivos más buscados del Servicio Secreto incluye a individuos procesados por tribunales federales con órdenes de captura vigentes y recompensas activas.

---

## Casos de Uso

- **Prevención de Fraude Bancario y Ciberdelincuencia:** Detección de cabecillas de redes de fraude electrónico financiero y compromiso de sistemas de pago.
- **Debida Diligencia Tecnológica y Corporativa:** Evaluación de personal técnico clave y proveedores con acceso privilegiado a infraestructura crítica.
- **Investigaciones Especiales de Cumplimiento (AML):** Cotejo de transacciones atípicas frente a actores requeridos por autoridades federales.

---

## Perfiles de Prueba Sandbox

| Consulta de Sujeto | Endpoint | Resultado Esperado |
| :--- | :--- | :--- |
| Documento impar `10000001` | `/v2/secret-service` | Fugitivo de alto perfil (`foundInSecretService: true`). |
| Documento par `10000002` | `/v2/secret-service` | Registro limpio (`foundInSecretService: false`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/secret-service
```

- Query params: `fullName`, `documentNumber`, `documentType`
