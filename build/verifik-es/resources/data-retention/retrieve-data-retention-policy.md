# Consultar Política de Retención

> Obtiene la política efectiva de retención de datos para una cuenta o proyecto

> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/retrieve-data-retention-policy/
### Endpoint

```http
GET https://api.verifik.co/v2/data-retention/policy
```

Resuelve la política jerárquica de retención de datos para el cliente autenticado, aplicando sobrescrituras opcionales por proyecto o flujo.

### Headers

| Nombre | Valor |
| :--- | :--- |
| `Content-Type` | `application/json` |
| `Authorization` | `Bearer <token>` |

### Parámetros de consulta

| Nombre | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `projectId` | `string` | No | ID opcional del proyecto para resolver su configuración específica |
| `projectFlowId` | `string` | No | ID opcional del flujo de proyecto |

### Solicitud

#### Node.js

```javascript
const res = await fetch("https://api.verifik.co/v2/data-retention/policy?projectId=6266193db77ccc8111730c90", {
  method: "GET",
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

url = "https://api.verifik.co/v2/data-retention/policy?projectId=6266193db77ccc8111730c90"
headers = {
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
    "Content-Type": "application/json",
}

print(requests.get(url, headers=headers).json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "mode": "store",
    "types": {
      "documentImages": { "mode": "store", "retentionHours": 720 },
      "faceImages": { "mode": "ephemeral", "retentionHours": null },
      "ocrExtraction": { "mode": "store", "retentionHours": null },
      "documentLiveness": { "mode": "none", "retentionHours": null }
    },
    "webhookHoldHours": 24,
    "allowManualDelete": true
  }
}
```

#### 401

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```
