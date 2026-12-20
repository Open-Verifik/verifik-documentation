# Colombia — Cédula nacional premium (CC)

> Verifica una cédula colombiana (CC) con un perfil completo: escribes solo el número, la plataforma obtiene la fecha de expedición y te devuelve el mismo registro rico que cédula extra. Usa más créditos que la consulta básica de cédula.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-identidad/colombia/cedula-premium-cc/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/premium`

Respuesta: devuelve data (atributos de identidad disponibles para el número enviado), signature (metadatos de certificación del payload) e id (identificador de la solicitud). HTTP 404: no fue posible constituir un registro completo para el número en este flujo. HTTP 409: la solicitud no superó la validación de entrada (p. ej. longitud…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de CC; el servidor deja solo dígitos. Entre 5 y 10 caracteres (validación API). Example: `1234567890`. |

### Example Query

```json
{
  "documentNumber": "1234567890"
}
```

### Sample Responses

#### 200

Ejemplo de forma (placeholders ilustrativos, no personas reales):

```json
{
  "data": {
    "arrayName": [
      "NOMBRE1",
      "NOMBRE2",
      "APELLIDO1",
      "APELLIDO2"
    ],
    "dateOfBirth": "1990-05-20",
    "documentNumber": "1234567890",
    "documentType": "CC",
    "expeditionDate": "2015-08-12",
    "expeditionPlace": {
      "municipio": "Municipio de ejemplo",
      "departamento": "Departamento de ejemplo"
    },
    "firstName": "NOMBRE1 NOMBRE2",
    "fullName": "NOMBRE1 NOMBRE2 APELLIDO1 APELLIDO2",
    "gender": "HOMBRE",
    "isAlive": true,
    "lastName": "APELLIDO1 APELLIDO2"
  },
  "signature": {
    "dateTime": "April 21, 2026 9:34 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XXXXX"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentNumber maximum length: 10\n"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

**Finalidad:** **verificar** una **Cédula de Ciudadanía (CC)** frente a **fuentes oficiales** y devolver un **registro de identidad estructurado** para procesos de KYC y cumplimiento, no un simple sí/no sobre el número. Incluye **cómo figura el nombre**, **fecha de nacimiento**, **lugar y fecha de expedición** y, cuando las fuentes lo aportan, **género** e **indicación de supervivencia**, con un bloque de **certificación firmada**. Se **envía únicamente el número**; la **fecha de expedición se resuelve en el servidor** (sin tipo de documento ni fecha en la petición). El detalle equivale a [**cédula extra**](../../identity/colombia-full-id.mdx). El consumo de **créditos** es **superior** al de la [**consulta básica**](./colombian-citizen.mdx) por los pasos de resolución adicionales.

## Referencia de API

### Notas

- Solo **CC**: no se envía `documentType` ni `date`; el flujo resuelve la **fecha de expedición** de forma interna y luego aplica el mismo flujo ampliado que [**cédula extra**](../../identity/colombia-full-id.mdx).
- Comparado con [**consulta básica de cédula**](./colombian-citizen.mdx) (`/v2/co/cedula`), devuelve el conjunto **extra** completo a mayor coste en créditos.

### Premium directo vs precio dinámico

Esta página documenta el **endpoint premium explícito** (`/v2/co/cedula/premium`). Llamarlo directamente siempre usa **tarificación premium**.

El **precio dinámico** aplica cuando llama al [**endpoint básico de cédula**](./colombian-citizen.mdx#dynamic-pricing) (`/v2/co/cedula`) y la Consulta Dinámica escala automáticamente a una ruta de verificación extendida. Si esa escalada devuelve **HTTP 200**, se cobra el mismo **nivel premium** que esta ruta, no el nivel estándar. Consulte la [Política de Facturación y Consumo de Créditos — precios dinámicos](/verifik-es/politica-de-facturacion#dynamic-pricing-billing).

### Relacionados

- [Ciudadano colombiano (básico)](./colombian-citizen.mdx) — `GET/POST /v2/co/cedula`
- Documentación canónica (EN): [National ID premium (CC)](https://docs.verifik.co/identity-validation/colombia/colombian-cedula-premium)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/premium
```

- Query params: `documentNumber`
