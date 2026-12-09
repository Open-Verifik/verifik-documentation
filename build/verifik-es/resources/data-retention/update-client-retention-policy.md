# Actualizar Política de Retención de Cuenta

> Configura los modos de almacenamiento y retención predeterminados para toda tu cuenta Verifik

> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/update-client-retention-policy/
### Endpoint

```http
PUT https://api.verifik.co/v2/client-settings/data
```

Actualiza la política global de retención de datos en `ClientSettings.data`. Todos los proyectos y flujos heredan esta configuración salvo que definan una sobrescritura explícita.

### Headers

| Nombre | Valor |
| :--- | :--- |
| `Content-Type` | `application/json` |
| `Authorization` | `Bearer <token>` |

### Cuerpo de la solicitud

| Nombre | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `mode` | `string` | No | Modo predeterminado (`store`, `ephemeral`, `none`) |
| `types` | `object` | No | Reglas granulares para `documentImages`, `faceImages`, `ocrExtraction` y `documentLiveness` |
| `webhookHoldHours` | `number` | No | Horas de retención para webhooks (`24` a `72`) |
| `allowManualDelete` | `boolean` | No | Habilita o deshabilita las rutas de borrado manual |

### Solicitud

#### Node.js

```javascript
const res = await fetch("https://api.verifik.co/v2/client-settings/data", {
  method: "PUT",
  headers: {
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    mode: "store",
    types: {
      documentImages: { mode: "store", retentionHours: 720 },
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

url = "https://api.verifik.co/v2/client-settings/data"
headers = {
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
    "Content-Type": "application/json",
}
payload = {
    "mode": "store",
    "types": {
        "documentImages": {"mode": "store", "retentionHours": 720},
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

#### 400

```json
{
  "message": "Invalid webhook hold: must be between 24 and 72 hours",
  "code": "BadRequest"
}
```
