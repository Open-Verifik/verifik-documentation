# Mensajería SMS

> Envíe por POST un código SMS de un solo uso. La ruta fija phoneGateway en sms.
> Canonical docs: https://docs.verifik.co/verifik-es/communication/sms/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/sms`

Un envío correcto devuelve phoneGateway sms y estado sent. Se cobra cuando el OTP se entrega.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | Solo el número nacional. No incluya el indicativo. Example: `3001234567`. |
| `countryCode` | `string` | Yes | — | Indicativo que empieza por +. Example: `+57`. |
| `title` | `string` | No | — | Nombre de remitente opcional, de 1 a 15 caracteres. Example: `ACME`. |
| `language` | `string` | No | — | Idioma opcional de la plantilla. Example: `es`. |

### Example Request Body

```json
{
  "phone": "3001234567",
  "countryCode": "+57"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "sms",
    "status": "sent"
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
  "message": "\"phone\" is required"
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

#### 500 (Fuente no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**Mensajería SMS** es **POST** `https://api.verifik.co/v2/communication/sms`, no GET. El cuerpo exige `phone` y `countryCode` (un indicativo que empieza por `+`). La ruta fija `phoneGateway` en `sms`, así que no envíe ese campo. `title` opcional tiene de 1 a 15 caracteres y `language` elige el texto. Los tokens del dueño de la cuenta pueden llamarla. Un usuario de staff necesita el permiso de ejecución de Smart Tools.

## Qué devuelve la llamada

- `phone` y `countryCode`
- `phoneGateway` en `sms`
- `status`

## Casos de uso

- Envíe un código de acceso por SMS.
- Use un número nacional más el indicativo.
- Deje que la ruta elija la pasarela SMS.

---

## Referencia de la API

### Notas

- Esta ruta es POST, no GET.
- `phone` y `countryCode` son obligatorios. `countryCode` debe empezar por `+`.
- No envíe `phoneGateway`; la ruta lo fija en `sms`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `phone: "3001234567"`, `countryCode: "+57"` | 200 cuando se envía el OTP SMS. |
| Falta un valor obligatorio | Omit `phone` | 409 MissingParameter. |
| Valor desconocido | `countryCode: "57"` | 409 si countryCode no empieza por +. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/communication/sms
```

- Body params: `phone`, `countryCode`, `title`, `language`
