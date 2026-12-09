# Crear un Flujo de Proyecto

> Canonical docs: https://docs.verifik.co/verifik-es/resources/flujos-de-proyecto/create-a-project-flow-crear-un-flujo-de-proyecto/
### Endpoint

```
POST https://api.verifik.co/v3/project-flows
```

Crea un nuevo flujo de proyecto con configuración personalizada.

### Encabezados

| Nombre | Valor |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros de Cuerpo

| Nombre | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| `project` | string | Sí | ID del proyecto padre |
| `type` | string | Sí | Tipo de flujo: `onboarding` o `login` |
| `name` | string | Sí | Nombre del flujo |
| `description` | string | No | Descripción opcional |
| `signUpForm` | object | No | Configuración de formulario de registro |
| `documents` | object | No | Configuración de documentos y métodos de verificación |
| `liveness` | object | No | Configuración de vitalidad y búsqueda |
| `steps` | object | No | Pasos habilitados y su obligatoriedad |
| `integrations` | object | No | URLs de integración y webhooks |

### Ejemplo de Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch("https://api.verifik.co/v3/project-flows", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    body: JSON.stringify({
      project: "64a1b2c3d4e5f6789012345",
      type: "onboarding",
      name: "Onboarding Estándar",
      description: "Flujo con documentos y vitalidad",
      signUpForm: { fullName: true, email: true, phone: true },
      documents: { attemptLimit: 5, verificationMethods: ["SCAN_PROMPT"] },
      liveness: { attemptLimit: 3, minScore: 0.7 },
      steps: { document: "mandatory", liveness: "mandatory" },
      integrations: { webhook: "64a1b2c3...", redirectUrl: "https://example.com/success" }
    }),
  });
  console.log(await res.json());
}

run();
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v3/project-flows"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"
}
payload = {
    "project": "64a1b2c3d4e5f6789012345",
    "type": "onboarding",
    "name": "Onboarding Estándar",
    "description": "Flujo con documentos y vitalidad",
    "signUpForm": {"fullName": True, "email": True, "phone": True},
    "documents": {"attemptLimit": 5, "verificationMethods": ["SCAN_PROMPT"]},
    "liveness": {"attemptLimit": 3, "minScore": 0.7},
    "steps": {"document": "mandatory", "liveness": "mandatory"},
    "integrations": {"webhook": "64a1b2c3...", "redirectUrl": "https://example.com/success"}
}
r = requests.post(url, json=payload, headers=headers)
print(r.json())
```

### Ejemplo de Respuesta

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012346",
    "project": "64a1b2c3d4e5f6789012345",
    "type": "onboarding",
    "status": "draft",
    "version": 1,
    "name": "Onboarding Estándar",
    "description": "Flujo con documentos y vitalidad",
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

### Security Settings / Configuración de Seguridad

Los ajustes de seguridad permiten configurar quién puede acceder a tu sistema y qué nivel de estrictez aplicar durante la verificación.

### Login Settings / Configuración de Inicio de Sesión

La configuración de inicio de sesión define cómo los usuarios existentes acceden a tu sistema a través del flujo de proyecto.
