# Eliminar Datos de Inscripción (Derecho de Supresión)

> Elimina permanentemente imágenes KYC, selfies y datos personales (PII) en cumplimiento de GDPR y Ley 1581
> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/delete-app-registration-data/

### Endpoint

**DELETE** `https://api.verifik.co/v2/app-registrations/{id}/data`

Ejecuta una solicitud de Derecho de Supresión (GDPR / Ley 1581) sobre un registro de inscripción (AppRegistration). Todas las imágenes de documento, selfies faciales y datos personales (nombres, fechas, números de documento y OCR) se eliminan permanentemente del almacenamiento de archivos y la base de datos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único del registro de aplicación |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6add0c680b29eb28766c82ce",
    "status": "COMPLETED",
    "client": "6266193db77ccc8111730c90",
    "project": "6266193db77ccc8111730c91",
    "retention": {
      "purgedAt": "2026-10-26T22:35:00.000Z",
      "purgeReason": "right_to_erasure"
    }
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

#### 404

```json
{
  "message": "App registration not found",
  "code": "NotFound"
}
```

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/app-registrations/{id}/data
```

- Path params: `id`
