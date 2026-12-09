# Ejemplo de Acceso Telefónico

> Guía completa para implementar acceso telefónico usando la API de Verifik. Incluye ejemplos de código para SMS y WhatsApp, validación de OTP y configuración de proyectos.
> Canonical docs: https://docs.verifik.co/verifik-es/services/verifik-access-code-solution-via-api/ejemplo-acceso-telefonico/

Esta guía te muestra cómo implementar acceso telefónico usando la API de Verifik. El flujo incluye la creación de validaciones de teléfono (SMS o WhatsApp) y la validación del código OTP.

## Configuración

Si no has creado un proyecto y un projectFlow con la propiedad `type = login`, entonces aquí están los enlaces para eso:

- [Crear un Proyecto](/verifik-es/resources/proyectos/crear-un-proyecto)
- [Crear un Flujo de Proyecto](/verifik-es/resources/flujos-de-proyecto/actualizar-un-flujo-de-proyecto)

## Empecemos

El flujo principalmente comienza con la creación de la validación de teléfono, luego procedemos con la validación de esa validación de teléfono que tiene una condición de tiempo y también ingresando la contraseña de un solo uso que pertenece a esa validación de teléfono.

### Paso 1: Crear Validación de Teléfono (SMS)

```http
POST /phone/send-sms
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "phone": "+1234567890",
  "project_id": "your_project_id"
}
```

### Paso 2: Crear Validación de Teléfono (WhatsApp)

```http
POST /phone/send-whatsapp
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "phone": "+1234567890",
  "project_id": "your_project_id"
}
```

### Paso 3: Validar OTP de Teléfono

```http
POST /phone/verify-otp
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "phone": "+1234567890",
  "otp": "123456",
  "validation_id": "validation_id_from_step_1_or_2"
}
```

## Ejemplos de Código

#### JavaScript

```javascript
// Paso 1: Enviar SMS
const sendSMS = async (phone, projectId) => {
  const response = await fetch('https://api.verifik.co/v2/phone/send-sms', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${yourJwtToken}`
    },
    body: JSON.stringify({
      phone: phone,
      project_id: projectId
    })
  });
  return await response.json();
};

// Paso 2: Validar OTP
const verifyOTP = async (phone, otp, validationId) => {
  const response = await fetch('https://api.verifik.co/v2/phone/verify-otp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${yourJwtToken}`
    },
    body: JSON.stringify({
      phone: phone,
      otp: otp,
      validation_id: validationId
    })
  });
  return await response.json();
};
```

#### Python

```python
import requests

# Paso 1: Enviar SMS
def send_sms(phone, project_id):
    url = "https://api.verifik.co/v2/phone/send-sms"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {your_jwt_token}"
    }
    data = {
        "phone": phone,
        "project_id": project_id
    }
    response = requests.post(url, headers=headers, json=data)
    return response.json()

# Paso 2: Validar OTP
def verify_otp(phone, otp, validation_id):
    url = "https://api.verifik.co/v2/phone/verify-otp"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {your_jwt_token}"
    }
    data = {
        "phone": phone,
        "otp": otp,
        "validation_id": validation_id
    }
    response = requests.post(url, headers=headers, json=data)
    return response.json()
```

## Video Tutorial

  <iframe
    width="100%"
    height="400"
    src="https://www.youtube.com/embed/QEdQzUL7PpE"
    title="Phone Access Example Tutorial"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen>
  </iframe>

## Endpoints de API Relacionados

- [Crear una Validación de Teléfono de Registro de App](/verifik-es/resources/registros-aplicacion/crear-una-validacion-telefono-registro-aplicacion)
- [Validar una Validación de Teléfono](/verifik-es/resources/validar-una-validacion-telefono)
- [Acceso con API Key vía Teléfono](/verifik-es/autenticacion/acceso-con-llave-por-telefono)

## Recursos Adicionales

- [Precios de SMS y WhatsApp](/verifik-es/planes-y-precios/precios-de-sms-whatsapp)
- [Documentación de Acceso](/verifik-es/acceso)
- [Inicios de Sesión de Aplicación](/verifik-es/resources/app-logins-inicios-de-sesion-de-app)
