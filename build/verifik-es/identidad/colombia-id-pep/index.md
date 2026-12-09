# Colombia — PEP (Permiso Especial de Permanencia)

> Valida el PEP ante Migración Colombia mediante GET /v2/co/foreigner-id/pep.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/colombia-id-pep/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/pep`

La misma integración está disponible como POST con cuerpo JSON con los mismos campos. En GET usa parámetros de query como abajo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número del PEP, solo dígitos. 15 dígitos (longitud fija). Ejemplo: 123456789012345. |
| `expeditionDate` | `string` | Yes | — | Fecha de expedición en DD/MM/AAAA (ej. 10/10/2024). Debe coincidir con el documento. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "expeditionDate": "10/10/2024"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "documentNumber": "123456789012345",
    "documentType": "PEP",
    "expirationDate": "08/08/2018",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "identification": "17609583",
    "lastName": "VERIFIK",
    "status": "VENCIDO"
  },
  "signature": {
    "dateTime": "August 22, 2023 8:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "tnlkb"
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
  "message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

Verifik valida registros de **PEP** publicados por **Migración Colombia** para KYC, elegibilidad y cumplimiento.

## Qué devuelve esta API

- **Estado** (p. ej. **VIGENTE** / **VENCIDO**) y fechas clave, incluidas **expedición** y **vencimiento** cuando la fuente las entrega
- **Nombre** estructurado, metadatos del documento **PEP** e **identificación venezolana** cuando aplica
- Respuestas **firmadas** y posible **caché**

## Referencia de API

### Requisitos del documento

**¿Para quién es?** **Nacionales venezolanos** con *Permiso Especial de Permanencia* (**PEP**) — permiso **migratorio**, no el screening AML de “personas expuestas políticamente”.

| Campo | Orientación |
| --- | --- |
| **`documentNumber`** | Número del PEP, **solo dígitos**. En Colombia tiene **siempre 15 dígitos**. Ejemplo: `123456789012345`. |
| **`expeditionDate`** | Fecha de expedición en **`DD/MM/AAAA`** (ej. `10/10/2024`). Obligatoria. |

Guía completa: [Guía de documentos](/verifik-es/validacion-identidad/colombia/guia-documentos-identidad-colombia).

## Características

- **Consulta oficial de PEP** contra el flujo de Migración Colombia
- **Vigencia y fechas** cuando la fuente las devuelve

## Casos de uso

- **Empleo, banca y servicios** para connacionales venezolanos con PEP en Colombia
- **Programas humanitarios** que requieran acreditar estancia

### Notas

- **`expeditionDate`** debe estar en **`DD/MM/AAAA`**; formatos incorrectos suelen devolver **409**.
- **`GET`** y **`POST`** comparten el mismo manejador; usa **`POST`** si prefieres JSON en el cuerpo.
- Cambios en el portal o indisponibilidad pueden producir **404** / **500**.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/pep
```

- Query params: `documentNumber`, `expeditionDate`
