# Validaciones Biométricas

> Sistema de verificación principal que procesa y valida datos biométricos de usuarios

> Canonical docs: https://docs.verifik.co/verifik-es/resources/validaciones-biometricas/
### Descripción

Las Validaciones Biométricas son el sistema de verificación principal dentro de Verifik que procesa y valida datos biométricos de usuarios durante el proceso de autenticación y registro. Piensa en ellas como el punto de control de seguridad que asegura que los usuarios son quienes dicen ser verificando su identidad biométrica a través de reconocimiento facial y detección de vida.

### Cómo Funcionan las Validaciones Biométricas

Cada Validación Biométrica representa una sola sesión de verificación biométrica que procesa datos biométricos enviados por el usuario. Cuando alguien toma una selfie o proporciona datos biométricos durante el registro, inicio de sesión o verificación de cuenta, Verifik crea una Validación Biométrica para analizar los datos biométricos y confirmar la identidad del usuario.

Actualmente, las Validaciones Biométricas soportan estos tipos:

* **validation** - Proceso de verificación biométrica estándar
* **login** - Verificación biométrica para autenticación de usuario
* **onboarding** - Verificación biométrica para registro de nuevos usuarios
* **liveness** - Detección de vida y anti-suplantación

### Qué Rastrean las Validaciones Biométricas

Las Validaciones Biométricas son sistemas de verificación integrales que procesan cada aspecto de la verificación biométrica:

#### Información Biométrica:
* Reconocimiento facial y coincidencia de identidad
* Detección de vida y anti-suplantación
* Evaluación de calidad y análisis de imagen
* Verificación de identidad de usuario

#### Proceso de Verificación:
* Captura y procesamiento de imagen
* Generación de plantilla biométrica
* Coincidencia y comparación de identidad
* Detección y validación de vida

#### Características de Seguridad:
* Anti-suplantación y detección de fraude
* Evaluación y validación de calidad
* Coincidencia y comparación de plantilla
* Evaluación y puntuación de riesgo

### Endpoints de la API

#### Crear una Validación Biométrica
```http
POST https://api.verifik.co/v2/biometric-validations
```

#### Listar Todas las Validaciones Biométricas
```http
GET https://api.verifik.co/v2/biometric-validations
```

#### Recuperar una Validación Biométrica
```http
GET https://api.verifik.co/v2/biometric-validations/{validationId}
```

### Estructura del Objeto Validación Biométrica

```json
{
  "id": "biometric_validation_123456789",
  "userId": "user_123456789",
  "status": "completed",
  "type": "validation",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good"
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```

### Casos de Uso

- **Autenticación de Usuario**: Verifica identidad a través de verificación biométrica
- **Registro de Cuenta**: Confirma identidad de usuario durante el registro
- **Prevención de Fraude**: Detecta y previene ataques de suplantación biométrica
- **Seguridad**: Mejora seguridad de cuenta a través de verificación biométrica
