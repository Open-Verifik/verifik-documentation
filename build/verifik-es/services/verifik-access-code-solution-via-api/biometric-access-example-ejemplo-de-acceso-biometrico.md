# Ejemplo de Acceso Biométrico

> Guía completa para implementar acceso biométrico usando la API de Verifik. Incluye ejemplos de código para reconocimiento facial, detección de vida y validación biométrica.
> Canonical docs: https://docs.verifik.co/verifik-es/services/verifik-access-code-solution-via-api/biometric-access-example-ejemplo-de-acceso-biometrico/

## Configuración

Si no has creado un proyecto y un projectFlow con la propiedad type = **login**, entonces aquí están los enlaces para eso:

- [Crear un Proyecto](/verifik-es/resources/proyectos/crear-un-proyecto)
- [Crear un Flujo de Proyecto](/verifik-es/resources/flujos-de-proyecto/create-a-project-flow-crear-un-flujo-de-proyecto)

## Empecemos

El flujo principalmente comienza con la creación de la validación biométrica, luego procedemos con la validación de esa validación biométrica que tiene una condición de tiempo y también ingresando el token JWT en los headers > Authorization una vez que la Validación Biométrica es creada para autorizar la **validación**.

### Paso 1: Crear Validación Biométrica

```http
POST https://api.verifik.co/v2/biometric-validations
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "projectId": "your_project_id",
  "faceImage": "base64_encoded_image"
}
```

### Paso 2: Validar Validación Biométrica

```http
POST https://api.verifik.co/v2/biometric-validations/{validation_id}/validate
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "faceImage": "base64_encoded_image"
}
```

### Video Tutorial

  <iframe
    width="100%"
    height="400"
    src="https://www.youtube.com/embed/0vgyvnFg5QY"
    title="Biometric Access Example Tutorial"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen>
  </iframe>

### Endpoints de API

- [Crear una Validación Biométrica](/verifik-es/resources/crear-una-validacion-biometrica)
- [Validar una Validación Biométrica de Inicio de Sesión de App](/verifik-es/resources/validaciones-biometricas/recuperar-una-validacion-biometrica)
