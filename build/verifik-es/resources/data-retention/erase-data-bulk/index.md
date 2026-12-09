# Borrado Masivo de Datos

> Inicia un proceso asíncrono de eliminación masiva de medios y datos KYC por proyecto o cuenta
> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/erase-data-bulk/

### Endpoint

**POST** `https://api.verifik.co/v2/data-retention/erase`

Inicia una operación asíncrona de borrado masivo. Elimina permanentemente los archivos multimedia bajo el prefijo objetivo y limpia los campos de PII en la base de datos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scope` | `string` | Yes | — | Alcance del borrado: "project" o "client" |
| `projectId` | `string` | Conditional | — | Obligatorio cuando scope es "project" Example: `6266193db77ccc8111730c90`. |
| `before` | `string (ISO 8601)` | No | — | Fecha límite opcional para borrar registros anteriores Example: `2026-01-01T00:00:00.000Z`. |
| `types` | `array` | No | — | Filtro opcional de tipos de medio (p. ej., ["documentImages", "faceImages"]) |

### Example Request Body

```json
{
  "scope": "project",
  "projectId": "6266193db77ccc8111730c90",
  "before": "2026-01-01T00:00:00.000Z",
  "types": [
    "documentImages",
    "faceImages"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "jobId": "erase_6add0c680b29eb28766c82ce",
    "status": "QUEUED",
    "scope": "project",
    "projectId": "6266193db77ccc8111730c90",
    "estimatedRecords": 1420
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/data-retention/erase
```

- Body params: `scope`, `projectId`, `before`, `types`
