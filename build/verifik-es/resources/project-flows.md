# Flujos de Proyecto

> Los Flujos de Proyecto son las plantillas que definen cómo los usuarios verifican su identidad en tu sistema con SmartEnroll y HumanID.

> Canonical docs: https://docs.verifik.co/verifik-es/resources/project-flows/
### Descripción general

Los **Flujos de Proyecto (`ProjectFlows`)** son las plantillas de configuración que definen cómo los usuarios verifican su identidad en tu sistema. Funcionan como el plano operativo que indica a Verifik qué pasos ejecutar, qué datos recolectar, qué verificaciones de documentos, vivacidad y **HumanID** aplicar y qué tan estrictos serán los umbrales de seguridad.

### Cómo funcionan los Flujos de Proyecto

Cada Flujo de Proyecto define un recorrido completo de verificación. Cuando un usuario inicia una sesión, Verifik ejecuta tu flujo paso a paso conforme a tus reglas de seguridad y cumplimiento.

Actualmente, los Flujos de Proyecto soportan estos tipos:

* **`onboarding`** — Para que nuevos usuarios se registren y completen su KYC/KYB en SmartEnroll (con generación opcional de credencial **HumanID**).
* **`login`** — Para que usuarios existentes accedan a tu sistema mediante validación biométrica o sin contraseñas.

### Qué configuran los Flujos de Proyecto

#### Experiencia de usuario y registro
* Campos del formulario de registro (`signUpForm`) y orden de los pasos
* Validación OTP por correo electrónico y teléfono (SMS / WhatsApp)
* Comportamiento de onboarding, enlaces de reanudación y omisión de KYC (`onboardingSettings`)

#### Documentos, Vivacidad y Seguridad
* **Escaneo y Vivacidad de Documentos** (`documents.documentLiveness`, `documents.verificationMethods`, `documents.documentTypes`, `documents.attemptLimit`)
* **Vivacidad Facial y Biométrica** (`liveness.minScore`, `liveness.searchMinScore`, `liveness.attemptLimit`, `liveness.kycType`)
* **HumanID integrado (`humanAuthn`)** — Emisión de credenciales biométricas de conocimiento cero (`mode`, `outputFormat`, `tolerance`, `publicDataKeys`, `livenessAtCreation`) y proveedor de almacenamiento (`storage.provider`: `"ipfs" | "cloud" | "none"`)

#### Integraciones
* Webhooks vinculados (`integrations.webhook`) para recibir eventos en tiempo real
* URLs de redirección al finalizar (`integrations.redirectUrl`)
* Estrategias de listas blancas/negras y validación contra fuentes oficiales

### Endpoints de la API

#### Listar todos los Flujos de Proyecto
```
GET https://api.verifik.co/v2/project-flows
```

#### Recuperar un Flujo de Proyecto
```
GET https://api.verifik.co/v2/project-flows/{flowId}
```

#### Actualizar un Flujo de Proyecto
```
PUT https://api.verifik.co/v3/project-flows/{flowId}
```

#### Eliminar un Flujo de Proyecto
```
DELETE https://api.verifik.co/v2/project-flows/{flowId}
```

### Estructura del Objeto Flujo de Proyecto

```json
{
  "_id": "64a1b2c3d4e5f6789012346",
  "project": "64a1b2c3d4e5f6789012345",
  "name": "Flujo Estándar SmartEnroll + HumanID",
  "type": "onboarding",
  "status": "active",
  "documents": {
    "attemptLimit": 3,
    "verificationMethods": ["SCAN_AGENT"],
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "includeForensicReport": true
    }
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  },
  "integrations": {
    "webhook": "66df272bf82f3bfab17dea9b",
    "redirectUrl": "https://example.com/success"
  },
  "createdAt": "2026-10-30T10:30:00Z",
  "updatedAt": "2026-10-30T10:30:00Z"
}
```

### Casos de uso

- **Onboarding personalizado**: Define pasos exactos de registro, OCR con Scan Agent y Vivacidad de Documentos.
- **Credenciales HumanID**: Emite identidades criptográficas sin almacenar plantillas biométricas al completar KYC.
- **Gestión de riesgo y cumplimiento**: Ajusta umbrales de vivacidad, consultas oficiales y revisión manual según el perfil de riesgo.
- **Automatización con MCP**: Configura y actualiza flujos programáticamente mediante `verifik_update_project_flow` en [Verifik MCP](/verifik-es/ai/mcp).
