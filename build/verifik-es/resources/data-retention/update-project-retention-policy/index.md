# Actualizar Política de Retención de Proyecto

> Configura sobrescrituras de retención y almacenamiento para un proyecto específico

> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/update-project-retention-policy/
### Endpoint

```http
PUT https://api.verifik.co/v2/projects/{id}/data-retention
```

Configura una política de retención específica a nivel de proyecto. Las validaciones e inscripciones realizadas bajo este proyecto aplicarán estas reglas en lugar de las predeterminadas de la cuenta.

> **NOTE**
Las configuraciones por proyecto no pueden flexibilizar restricciones más estrictas definidas a nivel de cuenta (por ejemplo, si la cuenta usa `none`, un proyecto no puede volver a `store`).

### Headers

| Nombre | Valor |
| :--- | :--- |
| `Content-Type` | `application/json` |
| `Authorization` | `Bearer <token>` |

### Parámetros de ruta

| Nombre | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Sí | Identificador único del proyecto |

### Cuerpo de la solicitud

| Nombre | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `mode` | `string` | No | Modo de almacenamiento (`store`, `ephemeral`, `none`) |
| `types` | `object` | No | Reglas granulares para `documentImages`, `faceImages`, `ocrExtraction` y `documentLiveness` |
| `webhookHoldHours` | `number` | No | Horas de retención para webhooks (`24` a `72`) |
| `allowManualDelete` | `boolean` | No | Habilita o deshabilita el borrado manual en este proyecto |

### Solicitud

#### Node.js

```javascript
const projectId = "6266193db77ccc8111730c90";
const res = await fetch(`https://api.verifik.co/v2/projects/${projectId}/data-retention`, {
  method: "PUT",
  headers: {
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    mode: "ephemeral",
    types: {
      documentImages: { mode: "ephemeral", retentionHours: null },
      faceImages: { mode: "ephemeral", retentionHours: null },
      ocrExtraction: { mode: "store", retentionHours: null },
      documentLiveness: { mode: "none", retentionHours: null },
    },
    webhookHoldHours: 24,
    allowManualDelete: true,
  }),
});
console.log(await res.json());
```

#### Python

```python
import os, requests

project_id = "6266193db77ccc8111730c90"
url = f"https://api.verifik.co/v2/projects/{project_id}/data-retention"
headers = {
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
    "Content-Type": "application/json",
}
payload = {
    "mode": "ephemeral",
    "types": {
        "documentImages": {"mode": "ephemeral", "retentionHours": None},
        "faceImages": {"mode": "ephemeral", "retentionHours": None},
        "ocrExtraction": {"mode": "store", "retentionHours": None},
        "documentLiveness": {"mode": "none", "retentionHours": None},
    },
    "webhookHoldHours": 24,
    "allowManualDelete": True,
}

print(requests.put(url, json=payload, headers=headers).json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "mode": "ephemeral",
    "types": {
      "documentImages": { "mode": "ephemeral", "retentionHours": null },
      "faceImages": { "mode": "ephemeral", "retentionHours": null },
      "ocrExtraction": { "mode": "store", "retentionHours": null },
      "documentLiveness": { "mode": "none", "retentionHours": null }
    },
    "webhookHoldHours": 24,
    "allowManualDelete": true
  }
}
```
