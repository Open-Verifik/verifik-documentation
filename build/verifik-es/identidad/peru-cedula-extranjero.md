# 🇵🇪 Perú - Cédula de Extranjero

> Servicio de validación de cédula de extranjero peruano para verificar documentos de identidad de extranjeros
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/peru-cedula-extranjero/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/foreigner-id/ce`

Servicio de validación de cédula de extranjero peruano para verificar documentos de identidad de extranjeros

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de documento de la persona a consultar. Example: `005015372`. |
| `dateOfBirth` | `string` | Yes | — | La fecha de nacimiento del propietario del documento. Example: `16/08/1993`. |

### Example Query

```json
{
  "documentNumber": "005015372",
  "dateOfBirth": "16/08/1993"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "CORDERO",
      "SANCHEZ",
      "ANA",
      "RENE"
    ],
    "dateOfBirth": "16/08/1993",
    "documentNumber": "005015372",
    "firstName": "ANA RENE",
    "foreignerIdExpiration": "12/08/2025",
    "foreignerIdLastIssuance": "12/08/2021",
    "fullName": "ANA RENE CORDERO SANCHEZ",
    "immigrationStatus": "HUMANITARIA",
    "lastName": "CORDERO CAMPERO",
    "nationality": "VENEZOLANA",
    "residenceExpiration": "26/02/2025"
  },
  "signature": {
    "dateTime": "November 6, 2024 3:22 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "K0MMA"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - Falta número de documento

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 - Formato de fecha inválido

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

El servicio de Verificación de Identidad Peruano te permite verificar la identidad de un individuo en Perú por su número de cédula de extranjero. El servicio devuelve el nombre completo y otra información relacionada del individuo, incluyendo estado migratorio, nacionalidad, vencimiento de residencia y detalles de la cédula de extranjero, junto con una firma para certificar la autenticidad de la respuesta.

Este servicio es útil para verificar residentes extranjeros en Perú y acceder a su estado migratorio y validez de documentos.

## Características

- **Verificación de Cédula de Extranjero**: Verificar documentos de identidad de extranjeros en Perú
- **Verificación de Estado Migratorio**: Acceder al estado migratorio actual (ej. HUMANITARIA)
- **Información de Nacionalidad**: Obtener detalles de nacionalidad del residente extranjero
- **Validez de Documento**: Verificar vencimiento de cédula de extranjero y fechas de última emisión
- **Estado de Residencia**: Verificar fechas de vencimiento de residencia
- **Información Personal**: Acceder a nombre completo, primer nombre, apellido y fecha de nacimiento
- **Validación de Número de Documento**: Verificar números de documentos de extranjeros
- **Validación de Formato de Fecha**: Asegurar formato correcto de fecha de nacimiento (DD/MM/YYYY)
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Datos en Tiempo Real**: Acceder a información de extranjeros actual y actualizada
- **Manejo Completo de Errores**: Respuestas de error detalladas para varios escenarios
- **Integración con Inmigración Peruana**: Acceso directo a base de datos oficial de inmigración peruana
- **Gestión de Documentos de Extranjeros**: Seguimiento completo del ciclo de vida de cédula de extranjero
- **Cumplimiento de Residencia**: Monitorear estado de residencia y fechas de vencimiento

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pe/foreigner-id/ce
```

- Query params: `documentNumber`, `dateOfBirth`
