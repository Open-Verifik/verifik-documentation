# Proyectos

> Canonical docs: https://docs.verifik.co/verifik-es/resources/proyectos/proyectos/
### Resumen

Los proyectos son la base de tu sistema Verifik: contienen toda la información esencial de tu empresa u organización que se usará en todos tus servicios de verificación. Son como el perfil de tu empresa y aseguran que tu marca se represente de forma correcta y legal al usar los servicios de Verifik.

### Cómo funcionan los proyectos

Cada proyecto reúne la identidad, la marca y la información legal de tu empresa. Cuando un usuario pasa por un proceso de verificación, Verifik usa la configuración de tu proyecto para mostrar tu marca, enviar comunicaciones y cumplir los requisitos legales.

### Qué guardan los proyectos

Los proyectos son perfiles de empresa completos que definen cómo ven tu marca los usuarios:

#### Identidad de la empresa
* Nombre e información de contacto de tu empresa
* Direcciones legales y datos del negocio
* Correo de contacto para soporte y comunicaciones
* Enlaces a la política de privacidad y a los términos del servicio

#### Marca y diseño
* Logo e identidad visual de la empresa
* Colores de botones, textos y fondos
* Imágenes personalizadas y su posición
* Aspecto general de tu interfaz de verificación

#### Legal y cumplimiento
* Requisitos de la política de privacidad
* Enlaces a los términos y condiciones
* Datos del responsable de protección de datos
* Configuración de cumplimiento normativo

### Endpoints de la API

#### Crear un proyecto
```
POST https://api.verifik.co/v2/projects
```

#### Listar todos los proyectos
```
GET https://api.verifik.co/v2/projects
```

#### Recuperar un proyecto
```
GET https://api.verifik.co/v2/projects/{projectId}
```

#### Actualizar un proyecto
```
PUT https://api.verifik.co/v2/projects/{projectId}
```

### Estructura del objeto proyecto

```json
{
  "id": "proj_123456789",
  "name": "My Company",
  "description": "Company verification project",
  "logo": "https://example.com/logo.png",
  "primaryColor": "#0066CC",
  "secondaryColor": "#FFFFFF",
  "contactEmail": "support@mycompany.com",
  "privacyPolicyUrl": "https://mycompany.com/privacy",
  "termsOfServiceUrl": "https://mycompany.com/terms",
  "dataProtectionOfficer": {
    "name": "John Doe",
    "email": "dpo@mycompany.com",
    "address": "123 Main St, City, State"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Casos de uso

- **Marca uniforme**: asegura que tu marca se vea correctamente en todos los flujos de verificación
- **Cumplimiento legal**: cumple los requisitos normativos de protección de datos
- **Experiencia de usuario**: ofrece a tus usuarios una experiencia fluida y con tu marca
- **Varios proyectos**: administra proyectos distintos para cada unidad de negocio
