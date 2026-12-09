# Global - Teléfono Básico

> Detalles de la línea de un número telefónico a nivel mundial vía GET o POST /v2/look-ups/phone-basic: operador, tipo de línea, actividad y portabilidad. Precio fijo por consulta exitosa.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/phone-basic/

### Endpoint

**GET** `https://api.verifik.co/v2/look-ups/phone-basic`

El servicio Teléfono Básico devuelve detalles de la línea de un número móvil o fijo en cualquier país: operador actual y original, tipo de línea, tipo de SIM, si la línea está activa y señales de portabilidad. No devuelve nombre del titular, género, direcciones ni presencia en línea. Envíe countryCode (código de llamada numérico) y pho…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | Código de llamada numérico, no ISO2. Ejemplo: 57 para Colombia, 1 para Estados Unidos. |
| `phone` | `string` | Yes | — | Número nacional de la línea a consultar, sin prefijo de país, espacios ni puntuación. Example: `3006094511`. |

### Example Query

```json
{
  "countryCode": "57",
  "phone": "3006094511"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "about": "Carrier X",
    "countryCode": "57",
    "lineDetails": {
      "activeSinceDays": 900,
      "carrier": "Carrier X",
      "isActive": true,
      "isDisposable": false,
      "isPorted": true,
      "lastPortedDate": "2023-11-02T14:20:00Z",
      "lineType": "MOBILE",
      "numberOfPorts": 1,
      "originalCarrier": "Carrier Y",
      "simType": "POSTPAID"
    },
    "phone": "3006094511",
    "phones": [
      {
        "countryCode": "CO",
        "dialingCode": 57,
        "e164Format": "+573006094511",
        "nationalFormat": "3006094511"
      }
    ]
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Parámetros Faltantes)

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409 (Origen no disponible)

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

## Referencia de API

#### Precio

**Precio fijo por consulta exitosa** — el mismo precio que el componente **Detalles de línea** de [Consulta de Teléfono](/identity/phone-lookup). Use este endpoint cuando solo necesite estos datos y quiera un costo predecible por llamada. Un **404** (sin resultados) nunca se cobra.

[Consulta de Teléfono](/identity/phone-lookup) (`/v2/look-ups/phone`) devuelve identidad, detalles de línea y presencia en línea juntos con **precio dinámico** (paga por cada componente devuelto). Los endpoints de un solo componente son:

| Endpoint | Devuelve | Precio |
| --- | --- | --- |
| [`/v2/look-ups/id-enrichment`](/identity/phone-identity-enrichment) | Identidad: `name`, `gender`, `addresses` | Fijo |
| [`/v2/look-ups/phone-basic`](/identity/phone-basic) | Detalles de línea: operador, tipo de línea, actividad, portabilidad | Fijo |
| [`/v2/look-ups/phone-social`](/identity/phone-social) | Presencia en línea: servicios en línea registrados | Fijo |
| [`/v2/look-ups/phone`](/identity/phone-lookup) | Todo lo anterior cuando esté disponible | Dinámico (suma de componentes devueltos) |

Los precios por plan están en la página de precios de su panel.

### Notas

- Se admiten **GET** y **POST**. POST envía los mismos campos en el cuerpo JSON.
- `countryCode` es el **código de llamada numérico** (por ejemplo `57`), no un código ISO2 como `CO`.
- Envíe `phone` como **número nacional solamente** — no vuelva a anteponer el código de país.
- Los campos de `lineDetails` pueden ser `null` cuando no se conocen. `about` repite el operador por compatibilidad con Consulta de Teléfono.
- **Precio fijo** por consulta exitosa. Un **404** significa que no se encontró nada y **nunca se cobra**.
- La solicitud responde en 55 segundos. Una consulta lenta devuelve **409** con `Endpoint timed out, try again later.` y no se cobra.
- Este endpoint **no** demuestra que quien llama posee el aparato. Para verificación OTP, use [Validaciones de Teléfono](/verifik-es/resources/validaciones-telefono).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/look-ups/phone-basic
```

- Query params: `countryCode`, `phone`
