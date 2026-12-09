# Lista restrictiva — Direcciones de ransomware ransomwhe.re

> Criba una dirección contra la lista de direcciones de ransomware de ransomwhe.re. Ponga la dirección en fullName.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/ransomwhere-crypto-addresses/

### Endpoint

**GET** `https://api.verifik.co/v2/crypto/ransomwhere`

Una coincidencia pone foundInCryptoRansomwhere en true y llena details. Quien no está en la lista es HTTP 200 con foundInCryptoRansomwhere en false y details vacío.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre o, en una lista de billeteras, la dirección. Basta por sí solo. Example: `SAMPLE NAME`. |
| `documentType` | `string` | Conditional | — | Obligatorio con documentNumber si omite fullName. Un CPF sin nombre también exige dateOfBirth. |
| `documentNumber` | `string` | Conditional | — | Identificador de al menos 5 caracteres, con documentType, si omite fullName. Example: `12345678901`. |
| `dateOfBirth` | `string` | Conditional | — | Obligatoria para CPF, CI, CCPA, DUI o CCUY si omite fullName. Example: `1990-01-15`. |

### Example Query

```json
{
  "fullName": "bc1qexampleaddress000000000000000000000",
  "documentType": "CPF",
  "documentNumber": "12345678901",
  "dateOfBirth": "1990-01-15"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "fullName": "bc1qexampleaddress000000000000000000000",
    "foundInCryptoRansomwhere": true,
    "details": {
      "listName": "Watchlist — ransomwhe.re ransomware addresses"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "missing fullName or documentType|documentNumber"
}
```

#### 200 (Sin coincidencia)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE",
    "foundInCryptoRansomwhere": false,
    "details": {}
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fuente no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

Criba una dirección contra la lista de direcciones de ransomware de ransomwhe.re. Ponga la dirección en fullName.

## Qué devuelve la llamada

- `foundInCryptoRansomwhere`
- `details` en una coincidencia
- `fullName`

## Casos de uso

- Criba antes de pagar o dar de alta.
- Trate una bandera false como un 200 limpio.
- Envíe un nombre, o tipo y número de documento.

---

## Referencia de la API

### Notas

- Envíe `fullName`, o `documentType` y `documentNumber`.
- Quien no está listado es HTTP 200 con `foundInCryptoRansomwhere` en false.
- Un CPF sin nombre también exige `dateOfBirth`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `fullName: "bc1qexampleaddress000000000000000000000"` | 200 con foundInCryptoRansomwhere en true si la lista coincide. |
| Falta un valor obligatorio | Omit fullName and the document pair | 409 si faltan fullName y el par de documento. |
| Valor desconocido | `fullName: "CLEAN SAMPLE"` | 200 con foundInCryptoRansomwhere en false si el sujeto simplemente no está. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/crypto/ransomwhere
```

- Query params: `fullName`, `documentType`, `documentNumber`, `dateOfBirth`
