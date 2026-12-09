# Colombia — PPT (Permiso de Protección Temporal)

> Verificar estado del PPT ante Migración Colombia mediante GET /v2/co/foreigner-id/ppt.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/colombia-ppt/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/ppt`

También existe POST con el mismo cuerpo JSON. GET usa query.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número del PPT, solo dígitos. Normalmente hasta 7 dígitos (algunos sistemas rellenan a 15). Ejemplo: 2081381. Example: `123456789`. |
| `expeditionDate` | `string` | Yes | — | Fecha de expedición en DD/MM/AAAA (ej. 07/03/2022). Debe coincidir con el documento. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "expeditionDate": "07/03/2022"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "JUAN",
      "MIGUEL",
      "CAMERO",
      "MORALES"
    ],
    "documentNumber": "2081381",
    "documentType": "PPT",
    "expeditionDate": "07/03/2022",
    "expirationDate": "30/05/2031",
    "firstName": "JUAN MIGUEL",
    "fullName": "JUAN MIGUEL CAMERO MORALES",
    "lastName": "CAMERO MORALES",
    "status": "VIGENTE"
  },
  "signature": {
    "dateTime": "May 13, 2025 11:52 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "JD24J"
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

Validación del **PPT** ante **Migración Colombia** para KYC, programas sociales y cumplimiento.

## Qué devuelve la API

- **Estado** (p. ej. **VIGENTE**) y fechas clave
- **Nombre estructurado** y metadatos del permiso
- Respuesta **firmada**; caché opcional

## Referencia de API

### Requisitos del documento

**¿Para quién es?** **Nacionales venezolanos** en Colombia con *Permiso de Protección Temporal* (**PPT**) cuando necesitas el **estado migratorio** ante **Migración Colombia** (p. ej. VIGENTE, fechas de vencimiento).

| Campo | Orientación |
| --- | --- |
| **`documentNumber`** | Número del PPT, **solo dígitos**. Suele tener **hasta 7 dígitos**; algunos sistemas lo muestran rellenado a **15 caracteres**. Ejemplo: `2081381`. |
| **`expeditionDate`** | Fecha de expedición en **`DD/MM/AAAA`** (ej. `07/03/2022`). Obligatoria. |

También disponible: consulta de nombres vía [`/v2/co/cedula`](/verifik-es/validacion-identidad/colombia/ciudadano-colombiano) con `documentType=PPT`.

Guía completa: [Guía de documentos](/verifik-es/validacion-identidad/colombia/guia-documentos-identidad-colombia).

## Características

- Consulta de **PPT** ante Migración Colombia
- Campos de **vigencia** y fechas cuando la fuente los expone

## Casos de uso

- Programas de asistencia y empleo que requieran estado migratorio
- Onboarding financiero sujeto a verificación de PPT

### Notas

- **`expeditionDate`** debe estar en **`DD/MM/AAAA`**.
- **`GET`** y **`POST`** comparten la misma lógica.
- Cambios en el portal pueden producir **404** / **500**.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/ppt
```

- Query params: `documentNumber`, `expeditionDate`
