# El Objeto Webhook

> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/el-objeto-de-webhook/
### Descripción

El objeto Webhook representa configuraciones de webhooks para recibir notificaciones desde Verifik hacia tu backend.

### Atributos

#### `client`

**Tipo:** string (reference id)
**Requerido:** Sí

Referencia al cliente asociado con el webhook. Este es un campo requerido que vincula el webhook a un cliente específico.

#### `projectFlow`

**Tipo:** Array of string (reference id)
**Requerido:** No

Arreglo de referencias a objetos `ProjectFlow`. Si no se proporcionan flujos de proyecto, este campo por defecto es un arreglo vacío. Vincular o desvincular un `ProjectFlow` actualiza tanto `projectFlow.integrations.webhook` como el campo heredado `projectFlow.webhook`.

#### `batchConfigurations`

**Tipo:** Array of string (reference id)
**Requerido:** No

Arreglo de referencias a configuraciones de lotes SmartBatch / SmartReports asociadas a este webhook.

#### `events`

**Tipo:** Array of string
**Requerido:** No

Lista opcional de tipos de evento a los que se suscribe el webhook. Un arreglo vacío `[]` (o `["*"]`) suscribe a todos los eventos de los flujos y productos vinculados. Soporta nombres exactos (p. ej., `onboarding_app_registration_completed`, `document_liveness_failed`) y comodines de prefijo (p. ej., `onboarding_*`, `document_liveness_*`, `fleet_*`, `smart_batch_*`).

#### `signingSecretPreview`

**Tipo:** String | null
**Requerido:** No (solo lectura)

Vista previa enmascarada del secreto activo de firma HMAC-SHA256 (p. ej., `whsec_••••7e6f`). El secreto completo `signingSecret` se devuelve **una sola vez** al crear el webhook o al rotarlo mediante `POST /v2/webhooks/:id/rotate-secret`, y se almacena cifrado en reposo.

#### `timeoutMs`

**Tipo:** Number
**Requerido:** No

Tiempo máximo de espera HTTP por entrega en milisegundos. Por defecto es `10000` (rango permitido `2000`–`15000`).

#### `statistics`

**Tipo:** Object
**Requerido:** No

Almacena datos estadísticos relacionados con el webhook. Por defecto, este campo es un objeto vacío `{}`.

#### `isActive`

**Tipo:** Boolean
**Requerido:** Sí

Indica si el webhook está activo. Este es un campo requerido y debe establecerse como `true` o `false`.

#### `name`

**Tipo:** String
**Requerido:** Sí

El nombre del webhook. Este es un campo requerido y debe proporcionarse como una cadena de texto.

#### `url`

**Tipo:** String
**Requerido:** Sí

El endpoint URL al que el webhook enviará notificaciones. Este es un campo requerido y debe proporcionarse como una cadena válida.

#### `description`

**Tipo:** String
**Requerido:** No

Una breve descripción del webhook. Este es un campo opcional y puede usarse para agregar más contexto o detalles sobre el webhook.

#### `notification`

**Tipo:** Object
**Requerido:** No

Contiene configuraciones de notificación para el webhook. El objeto tiene los siguientes subcampos opcionales:

* **email** - `String` - Opcional - Dirección de correo electrónico a la cual se enviarán las notificaciones.
* **success** - `Boolean` - Opcional - Indica si se enviarán notificaciones en eventos exitosos. Por defecto es `false`.
* **fail** - `Boolean` - Opcional - Indica si se enviarán notificaciones en eventos fallidos. Por defecto es `true`.

### Objeto de Ejemplo

```json
{
  "_id": "66df272bf82f3bfab17dea9b",
  "client": "613a4b978482f60fd31bd7b7",
  "projectFlow": ["613a4b978482f60fd31bd7b8", "613a4b978482f60fd31bd7b9"],
  "batchConfigurations": [],
  "events": ["onboarding_*", "document_liveness_*"],
  "signingSecretPreview": "whsec_••••7e6f",
  "timeoutMs": 10000,
  "statistics": {},
  "isActive": true,
  "name": "Webhook KYC y Vivacidad de Documentos",
  "url": "https://api.example.com/webhooks/verifik",
  "description": "Recibe callbacks firmados de SmartEnroll y Vivacidad de Documentos.",
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  }
}
```

### Características

- **Asociación de cliente**: Vincula webhooks a clientes específicos
- **Integración con flujos de proyecto**: Conecta webhooks a múltiples flujos de proyecto
- **Configuración de notificaciones**: Configura notificaciones por correo para eventos de éxito/fallo
- **Seguimiento estadístico**: Monitorea el rendimiento y uso del webhook
- **Configuración flexible**: Campos opcionales para descripciones y configuraciones personalizadas
