# Estados Unidos - Pasaporte y entradas/salidas a EE. UU.

> Consulta de historial de viajes relacionado con pasaporte e ingresos/salidas a Estados Unidos
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-estados-unidos-entradas-pasaporte/

### Endpoint

**GET** `https://api.verifik.co/v2/passport/us/entries`

Envía firstName, lastName, dateOfBirth, passportNumber y passportCountry como parámetros de consulta. El formato de fecha debe seguir el contrato de tu integración (por ejemplo YYYY-MM-DD o dd/mm/yyyy).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `firstName` | `string` | Yes | — | Nombre del viajero según el pasaporte. Example: `JUAN`. |
| `lastName` | `string` | Yes | — | Apellido del viajero según el pasaporte. Example: `PÉREZ`. |
| `dateOfBirth` | `string` | Yes | — | Fecha de nacimiento (formato según contrato del proyecto). Example: `1990-01-15`. |
| `passportNumber` | `string` | Yes | — | Número de pasaporte. Example: `P12345678`. |
| `passportCountry` | `string` | Yes | — | País emisor del pasaporte (código ISO o nombre, según integración). Example: `CO`. |

### Example Query

```json
{
  "firstName": "JUAN",
  "lastName": "PÉREZ",
  "dateOfBirth": "1990-01-15",
  "passportNumber": "P12345678",
  "passportCountry": "CO"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EJEMPLO"
}
```

Utiliza este endpoint para solicitar **historial de viajes a EE. UU.** vinculado al pasaporte (entradas y salidas) en flujos de cumplimiento y screening. Proporciona los datos del viajero y del pasaporte como parámetros de consulta.

## Referencia de API

### Notas

- La **disponibilidad** de este producto puede estar restringida; confirma con tu equipo de cuenta antes de producción.
- Los **formatos de campo** (especialmente `dateOfBirth`) deben seguir el contrato de tu integración Verifik.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/passport/us/entries
```

- Query params: `firstName`, `lastName`, `dateOfBirth`, `passportNumber`, `passportCountry`
