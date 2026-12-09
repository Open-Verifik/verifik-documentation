# Colombia — Clasificación RUI

> Consulta la clasificación del Registro Universal de Ingresos (RUI) en Ventanilla Social DNP vía GET /v2/co/rui.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-rui/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rui`

Este endpoint es solo GET (parámetros de consulta). También se acepta POST con los mismos campos en el body.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Uno de CC, CE, TI, PPT, PEP, RC. |
| `documentNumber` | `string` | Yes | — | Número de documento sin espacios ni puntuación (5–15 caracteres). Example: `10000001`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codMpio": "11001",
    "departamento": "BOGOTA D.C.",
    "documentNumber": "10000001",
    "documentType": "CC",
    "edad": "26",
    "grupRui": "A",
    "grupoIngresos": "Solo ingreso estimado",
    "municipio": "BOGOTA",
    "nivelRui": "A01",
    "nombre": "MARIA ELENA LOPEZ GARCIA",
    "sexo": "Femenino"
  },
  "signature": {
    "dateTime": "August 10, 2026 8:00 PM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, TI, PPT, PEP, RC]"
}
```

Verifik consulta el **Registro Universal de Ingresos (RUI)** en **Ventanilla Social DNP** usando **`documentType`** y **`documentNumber`**.

> **INFO: Reemplaza SISBEN**
Este producto reemplaza la consulta SISBEN retirada (`GET /v2/co/sisben`). Use **`GET /v2/co/rui`** para la clasificación actual de grupo de ingresos en Ventanilla Social.

## Qué retorna esta API

- **`grupoIngresos`** — descripción del grupo de ingresos cuando la fuente la entrega
- **`grupRui`** / **`nivelRui`** — letra de grupo y nivel RUI (por ejemplo `A` / `A01`)
- **Ubicación** — `municipio`, `departamento`, `codMpio`
- **Datos de la persona** — `nombre`, `sexo`, `edad` cuando existen
- Identificadores del documento (`documentType`, `documentNumber`) y una respuesta **firmada** de Verifik

## Notas

- **Sandbox**: use los números de documento **`10000001`–`10000010`** (y los fixtures de error estándar del sandbox) para probar clasificaciones sin llamar a la fuente en vivo.
- Trate las respuestas como **datos personales sensibles**; cumpla las normas de privacidad de Colombia.
- La presencia de campos puede variar según la fuente; maneje siempre valores nulos en campos opcionales.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/rui
```

- Query params: `documentType`, `documentNumber`
