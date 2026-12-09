# Colombia — RETHUS (registro de talento humano en salud)

> Consulta el registro RETHUS de Colombia mediante GET /v2/co/cedula/rethus.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-rethus/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/rethus`

Los mismos campos pueden enviarse en POST con cuerpo JSON. GET usa parámetros de consulta como abajo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Uno de CC, CE, PPT. |
| `documentNumber` | `string` | Yes | — | Número sin espacios ni signos (5–15 caracteres). Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MARIA",
    "lastName": "GOMEZ LOPEZ",
    "fullName": "MARIA GOMEZ LOPEZ",
    "rethus": {
      "status": "ACTIVO EN RETHUS",
      "academic": [
        {
          "type": "Pregrado",
          "originDegree": "Nacional",
          "profession": "MÉDICO GENERAL",
          "startDate": "01/01/2010",
          "administrativeAct": "…",
          "entity": "…"
        }
      ],
      "dataSSO": []
    }
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "documentType must be one of [CC, CE, PPT]"
}
```

Verifik valida la identidad y consulta **RETHUS** (*Registro Único Nacional de Talento Humano en Salud*) con **`documentType`** y **`documentNumber`**. El flujo resuelve primero el ciudadano y luego RETHUS para **estado del registro**, **formación académica** y filas de **prestaciones / seguridad social (SSO)** cuando la fuente las devuelve.

## Qué devuelve la API

- Campos de **identidad** del ciudadano emparejado
- **`rethus.status`** — texto de estado en la grilla RETHUS
- **`rethus.academic`** — títulos / formación cuando existan
- **`rethus.dataSSO`** — prestaciones, modalidades y entidades cuando existan
- Respuesta **firmada** por Verifik

## Características

- Tipos aceptados en validación: **CC**, **CE**, **PPT**
- **Sin fecha de expedición** obligatoria
- **GET** y **POST** comparten el mismo manejador

## Casos de uso

- **Habilitación** de personal de salud
- **Cumplimiento** normativo y auditoría

### Notas

- La consulta RETHUS ocurre **después** de emparejar al ciudadano; si no hay coincidencia, puede devolverse **404** u otros errores.
- **`academic`** y **`dataSSO`** pueden ser **arrays vacíos**.
- Los datos son **personales y sensibles**; úsalos según la ley colombiana de habeas data en salud.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/rethus
```

- Query params: `documentType`, `documentNumber`
