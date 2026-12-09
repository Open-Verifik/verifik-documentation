# Borrado Masivo de Datos

> Inicia un proceso asíncrono de eliminación masiva de medios y datos KYC por proyecto o cuenta

> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/erase-data-bulk/
### Endpoint

```http
POST https://api.verifik.co/v2/data-retention/erase
```

Inicia una operación asíncrona de borrado masivo. Elimina permanentemente los archivos multimedia bajo el prefijo objetivo y limpia los campos de PII en la base de datos.

### Headers

| Nombre | Valor |
| :--- | :--- |
| `Content-Type` | `application/json` |
| `Authorization` | `Bearer <token>` |

### Cuerpo de la solicitud

| Nombre | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `scope` | `string` | Sí | Alcance del borrado: `"project"` o `"client"` |
| `projectId` | `string` | Condicional | Obligatorio cuando `scope` es `"project"` |
| `before` | `string` (ISO 8601) | No | Fecha límite opcional para borrar registros anteriores |
| `types` | `array` | No | Filtro opcional de tipos de medio (p. ej., `["documentImages", "faceImages"]`) |

### Solicitud

#### Node.js

```javascript
const res = await fetch("https://api.verifik.co/v2/data-retention/erase", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    scope: "project",
    projectId: "6266193db77ccc8111730c90",
    before: "2026-01-01T00:00:00.000Z",
    types: ["documentImages", "faceImages"],
  }),
});
console.log(await res.json());
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/data-retention/erase"
headers = {
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
    "Content-Type": "application/json",
}
payload = {
    "scope": "project",
    "projectId": "6266193db77ccc8111730c90",
    "before": "2026-01-01T00:00:00.000Z",
    "types": ["documentImages", "faceImages"],
}

print(requests.post(url, json=payload, headers=headers).json())
```

### Respuesta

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
