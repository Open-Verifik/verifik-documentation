# El Objeto Registro de Aplicación

> Canonical docs: https://docs.verifik.co/verifik-es/resources/registros-aplicacion/el-objeto-registro-aplicacion/
### Overview

El objeto Registro de Aplicación representa los procesos de registro de usuarios dentro de tus proyectos Verifik. Este objeto contiene toda la información necesaria para rastrear y gestionar las solicitudes de registro de usuarios y sus procesos de validación asociados.

### Atributos

#### `client`
**Type:** string (reference id)
**Required:** Yes

Cliente asociado con este registro.

#### `project`
**Type:** string (reference id)
**Required:** Yes

Proyecto al que pertenece este registro.

#### `projectFlow`
**Type:** string (reference id)
**Required:** Yes

Configuración de flujo específica para este registro.

#### `smartLink`
**Type:** String
**Required:** No

Referencia a un **OneTimeLink** (`link.verifik.co`) cuando el registro se creó con ese producto. **No** es la URL de continuación de SmartEnroll hospedado. Para reanudar una sesión incompleta de `/verify/{projectId}`, llama [Reenviar enlace de registro de aplicación](/verifik-es/resources/registros-aplicacion/reenviar-enlace-registro-aplicacion).

#### `status`
**Type:** String
**Required:** Yes

Estado actual del proceso de registro. Puede ser:
* `STARTED` - Solicitud de registro creada pero aún no procesada
* `ONGOING` - Registro en progreso
* `COMPLETED` - Registro completado exitosamente
* `COMPLETED_WITHOUT_KYC` - Registro completado sin verificación KYC
* `FAILED` - Registro fallido
* `NEEDS_MANUAL_VERIFICATION` - Registro requiere revisión manual
* `EXPIRED` - Sesión de registro expirada

#### `email`
**Type:** String
**Required:** No

Dirección de correo electrónico del usuario a registrar. Se requiere `email` o `phone`.

#### `phone`
**Type:** String
**Required:** No

Número de teléfono del usuario a registrar. Se requiere `email` o `phone`.

#### `countryCode`
**Type:** String
**Required:** No

Código de país asociado con el número de teléfono. Requerido si se proporciona `phone`. Formato: `+123`

#### `fullName`
**Type:** String
**Required:** No

Nombre completo de la persona que se está registrando. También se puede usar `firstName` y `lastName`.

#### `firstName`
**Type:** String
**Required:** No

Nombre de pila de la persona que se está registrando.

#### `lastName`
**Type:** String
**Required:** No

Apellido de la persona que se está registrando.

#### `language`
**Type:** String
**Required:** No

Idioma preferido para la comunicación durante el proceso de registro. Por defecto: `"en"`

#### `currentStep`
**Type:** String
**Required:** Yes

Paso actual en el proceso de registro.

#### `informationValidation`
**Type:** string (reference id)
**Required:** No

Referencia al objeto de Validación de Información si se recopiló información básica.

#### `emailValidation`
**Type:** string (reference id)
**Required:** No

Referencia al objeto de Validación de Correo Electrónico si se realizó validación de correo electrónico.

#### `phoneValidation`
**Type:** string (reference id)
**Required:** No

Referencia al objeto de Validación de Teléfono si se realizó validación de teléfono.

#### `biometricValidation`
**Type:** string (reference id)
**Required:** No

Referencia al objeto de Validación Biométrica si se realizó validación biométrica.

#### `documentValidation`
**Type:** string (reference id)
**Required:** No

Referencia al objeto de Validación de Documento si se realizó validación de documento.

#### `person`
**Type:** string (reference id)
**Required:** No

Referencia al objeto Person creado durante la validación biométrica.

#### `assignedCollection`
**Type:** string (reference id)
**Required:** No

Referencia a la Colección asignada para almacenar datos biométricos.

#### `createdAt`
**Type:** Date
**Required:** Yes

Marca de tiempo de cuándo se creó el registro de aplicación.

#### `zelfKey`
**Type:** Object | null
**Required:** No

Se completa cuando **HumanID (`humanAuthn`)** está habilitado en el `ProjectFlow`. Contiene los metadatos de la credencial HumanID generada (`enabled`, `mode`, `outputFormat`, `storageProvider` `"ipfs" | "cloud" | "none"` y referencia de prueba/QR). También se incluye en el webhook `onboarding_app_registration_completed`.

#### `manualReviewLog`
**Type:** Array of Object
**Required:** No

Registro de auditoría de decisiones manuales de verificación y cambios de estado por `adminOverride` (revisor, estado anterior, estado nuevo, nota y fecha).

#### `updatedAt`
**Type:** Date
**Required:** Yes

Marca de tiempo de cuándo se actualizó por última vez el registro de aplicación.

### Objeto de Ejemplo

```json
{
  "_id": "app_registration_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "smartLink": "smart_link_123456789",
  "status": "COMPLETED",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "emailValidation": "email_validation_123456789",
  "phoneValidation": "phone_validation_123456789",
  "biometricValidation": "biometric_validation_123456789",
  "documentValidation": "document_validation_123456789",
  "zelfKey": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "storageProvider": "cloud"
  },
  "manualReviewLog": [],
  "ipAddress": "192.168.1.1",
  "userAgent": "Mozilla/5.0...",
  "expiresAt": "2024-01-15T11:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
