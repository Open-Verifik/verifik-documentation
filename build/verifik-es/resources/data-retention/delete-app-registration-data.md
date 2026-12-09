# Eliminar Datos de Inscripción (Derecho de Supresión)

> Elimina permanentemente imágenes KYC, selfies y datos personales (PII) en cumplimiento de GDPR y Ley 1581

> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/delete-app-registration-data/
### Endpoint

```http
DELETE https://api.verifik.co/v2/app-registrations/{id}/data
```

Ejecuta una solicitud de **Derecho de Supresión (GDPR / Ley 1581)** sobre un registro de inscripción (`AppRegistration`). Todas las imágenes de documento, selfies faciales y datos personales (nombres, fechas, números de documento y OCR) se eliminan permanentemente del almacenamiento de archivos y la base de datos.

Solo se conserva un registro mínimo de estado y facturación para auditoría de consumo.

### Headers

| Nombre | Valor |
| :--- | :--- |
| `Content-Type` | `application/json` |
| `Authorization` | `Bearer <token>` |

### Parámetros de ruta

| Nombre | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Sí | Identificador único del registro de aplicación |

### Solicitud

#### Node.js

```javascript
const regId = "6add0c680b29eb28766c82ce";
const res = await fetch(`https://api.verifik.co/v2/app-registrations/${regId}/data`, {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    "Content-Type": "application/json",
  },
});
console.log(await res.json());
```

#### Python

```python
import os, requests

reg_id = "6add0c680b29eb28766c82ce"
url = f"https://api.verifik.co/v2/app-registrations/{reg_id}/data"
headers = {
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
    "Content-Type": "application/json",
}

print(requests.delete(url, headers=headers).json())
```

### Respuesta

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
