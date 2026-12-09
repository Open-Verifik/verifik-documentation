# Validar una Validación Biométrica de Inicio de Sesión de Aplicación

> Procesa datos biométricos enviados por usuarios para verificar su identidad y completar el proceso de validación
> Canonical docs: https://docs.verifik.co/verifik-es/resources/validar-una-validacion-biometrica-inicio-sesion-aplicacion/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/validate`

Procesa datos biométricos enviados por usuarios para verificar su identidad y completar el proceso de validación

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Imagen codificada en Base64 del rostro del usuario para validación biométrica. Example: `base64_encoded_image_data`. |

### Example Request Body

```json
{
  "image": "base64_encoded_image_data"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "status": "completed",
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "biometricData": {
      "faceImage": "base64_encoded_image",
      "template": "biometric_template_data",
      "quality": "good",
      "livenessScore": 0.95
    },
    "riskScore": 0.05,
    "completedAt": "2024-01-15T10:32:00Z",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 400

```json
{
  "error": "Datos biométricos inválidos",
  "message": "INVALID_BIOMETRIC_DATA"
}
```

#### 400 (Detección de Vida Fallida)

```json
{
  "error": "Detección de vida fallida",
  "message": "LIVENESS_DETECTION_FAILED"
}
```

#### 400 (Verificación de Identidad Fallida)

```json
{
  "error": "Verificación de identidad fallida",
  "message": "IDENTITY_VERIFICATION_FAILED"
}
```

### Descripción General

Una Validación Biométrica es una instancia dentro del sistema de Verifik que te permite procesar y validar identidades de usuarios mediante reconocimiento facial y detección de vida. Este endpoint procesa los datos biométricos enviados por los usuarios para verificar su identidad y completar el proceso de validación. Esto se utiliza típicamente después de que un usuario ha completado su sesión de detección de vida.

### Características

- **Verificación Biométrica**: Procesa reconocimiento facial y detección de vida
- **Evaluación de Calidad**: Analiza la calidad de imagen y la calidad de plantilla biométrica
- **Protección Anti-Suplantación**: Seguridad avanzada contra intentos biométricos falsos
- **Puntuación de Riesgo**: Calcula puntuaciones de riesgo para decisiones de autenticación
- **Token de Autenticación**: Genera tokens seguros para acceso a la aplicación
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Resultados Completos**: Resultados de verificación detallados y datos biométricos
- **Características de Seguridad**: Validación de sesión de vida y generación de tokens seguros

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/validate
```

- Body params: `image`
