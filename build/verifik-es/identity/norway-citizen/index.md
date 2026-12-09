# Noruega — Consulta y Validación de Identidad Ciudadana (KYC)

> La verificación de identidad y de empresario individual de Noruega consulta a una persona o autónomo en la fuente oficial de este identificador (ORGNR). Envíe ese número en `documentNumber`. Úsela cuando el alta necesita el nombre legal, el estado de registro y los atributos de identidad que publica la fuente.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/norway-citizen/

### Endpoint

**GET** `https://api.verifik.co/v2/no/citizen`

Consulte la fuente oficial de identidad y de autónomos de Noruega con documentNumber. documentType elige la familia del identificador (ORGNR). Una respuesta correcta incluye el nombre legal, el estado de registro, el identificador enviado y los atributos oficiales de identidad que publica la fuente. Sirve para el KYC de una persona o u…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número oficial de identidad o de contribuyente de la persona o del autónomo (ORGNR). Example: `974760673`. |
| `documentType` | `string` | No | `es` | Identificador del tipo de documento. El valor por defecto es ORGNR. |

### Example Query

```json
{
  "documentType": "ORGNR",
  "documentNumber": "974760673"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "ORGNR",
    "documentNumber": "974760673",
    "fullName": "Alex Example",
    "registrationStatus": "ACTIVE",
    "attributes": {
      "locality": "Oslo",
      "postalCode": "0150",
      "country": "Norway"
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
  "message": "missing documentNumber"
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Registro no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

La **verificación de identidad y de empresario individual de Noruega** consulta a una persona o autónomo en la fuente oficial de este identificador (ORGNR). Envíe ese número en `documentNumber`. Úsela cuando el alta necesita el nombre legal, el estado de registro y los atributos de identidad que publica la fuente.

`documentNumber` es obligatorio. `documentType` toma por defecto `ORGNR`. Omítalo para conservar ese valor o envíe `ORGNR` de forma explícita.

## Qué devuelve el registro

- Nombre legal de la persona o del autónomo
- Estado de registro
- Identificador consultado
- Atributos oficiales de identidad que publica la fuente

## Casos de uso

- Confirmar un autónomo o una persona registrada en Noruega durante el alta.
- Cruzar el nombre legal del expediente con el identificador oficial.
- Guardar el estado de registro y los atributos de identidad que publica la fuente oficial.

---

## Referencia de la API

### Notas

- **Formato del identificador.** El organisasjonsnummer tiene 9 dígitos. Envíe solo dígitos, sin espacios.
- Identificador del tipo de documento. El valor por defecto es `ORGNR`.
- La etiqueta de estado del ejemplo ilustra el campo. El registro en vivo devuelve su propia etiqueta, que puede estar en el idioma local.
- Envíe `documentNumber` y, cuando deba nombrar la familia del identificador, `documentType`. Esos son los parámetros de cliente de esta ruta.
- El JSON de ejemplo ilustra los campos anteriores. Una llamada en vivo devuelve la ficha del registro para el identificador enviado.

---

## Pruebas en sandbox

Con la cuenta en modo sandbox, los mismos parámetros ejercitan esta ruta. La tabla describe la respuesta documentada para cada caso.

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "ORGNR"`, `documentNumber: "974760673"` | 200 con nombre legal, estado, identificador y domicilio o atributos de identidad cuando la fuente tiene el número. |
| **Sin documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` si se omite `documentNumber`. |
| **Número desconocido** | `documentNumber: "000000000"` | 404 `NotFound` cuando el registro no tiene ficha para ese número. |

401 cuando falta el token bearer o es rechazado.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/no/citizen
```

- Query params: `documentNumber`, `documentType`
